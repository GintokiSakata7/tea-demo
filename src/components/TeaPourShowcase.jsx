import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { Camera, CheckCircle2, Flame, MessageCircle, RotateCcw, Sparkles, ThermometerSun } from 'lucide-react'
import { useStore } from '../store'
import { Eyebrow } from './UI'
import WebGLSmokeCanvas, { SpiceEmberCanvas } from './WebGLSmokeCanvas'

// Distinct clips strictly separate from Hero video (Mixkit 9369)
const POUR_BEATS = [
  {
    id: 0,
    short: '01 · Decoction Craft',
    progress: 0.14,
    temp: '92°C',
    tag: 'Stage 01 · Extraction',
    title: 'Calibrated brass-kettle infusion.',
    desc: 'Slow-steeped Assam CTC leaves, crushed ginger, and palm jaggery build deep amber crema and body without chef guesswork.',
    proof: 'Zero Chef Dependency · Standardized SOP',
    videoUrl: 'https://assets.mixkit.co/videos/816/816-720.mp4',
    posterUrl: 'https://assets.mixkit.co/videos/816/816-thumb-720-0.jpg',
    caption: 'Rich decoction extraction & caramel crema',
  },
  {
    id: 1,
    short: '02 · Bellam Swirl',
    progress: 0.55,
    temp: '89°C',
    tag: 'Stage 02 · Purity',
    title: 'Pure Thati Bellam, zero white sugar.',
    desc: 'Golden caramel-toned palm jaggery brew swirls into warm glass with natural minerals and smooth sweetness.',
    proof: '100% Farm-Sourced Palm Jaggery',
    videoUrl: 'https://assets.mixkit.co/videos/9267/9267-720.mp4',
    posterUrl: 'https://assets.mixkit.co/videos/9267/9267-thumb-720-0.jpg',
    caption: 'Mineral-rich palm jaggery swirl in crystal glass',
  },
  {
    id: 2,
    short: '03 · Outlet Serve',
    progress: 0.92,
    temp: '86°C',
    tag: 'Stage 03 · Trust',
    title: 'Steaming counter pour customers return for.',
    desc: 'Authentic frothy chai poured fast across busy Indian mornings — turning walk-ins into daily twice-a-day regulars.',
    proof: 'Built for High Daily Repeat Footfall',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-pouring-chai-tea-into-cups-4442/720p.mp4',
    posterUrl: 'https://cdn.coverr.co/videos/coverr-pouring-chai-tea-into-cups-4442/thumbnail?width=720',
    caption: 'Authentic outlet chai poured hot into cutting glasses',
  },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const RING_RADIUS = 14
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export default function TeaPourShowcase() {
  const containerRef = useRef(null)
  const videoRefs = useRef([])
  const ringCircleRef = useRef(null)
  const pctLabelRef = useRef(null)
  const scrollBoostRef = useRef(0)
  const smokeIntensityRef = useRef(0.55)
  const lastProgressRef = useRef(0)
  const { whatsappUrl } = useStore()

  const [activeBeat, setActiveBeat] = useState(0)
  const [outletCam, setOutletCam] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false
  )
  const [isManualMode, setIsManualMode] = useState(false)
  const manualAnimRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isMobile ? ['start 0.82', 'end 0.28'] : ['start start', 'end end'],
  })

  const combinedProgress = useMotionValue(0)
  const smoothProgress = useSpring(combinedProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  })

  const cameraScale = useTransform(smoothProgress, [0, 1], [1.01, 1.07])
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.4, 0.85, 0.6])
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.08, 1])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isManualMode) {
      combinedProgress.set(latest)
    }
  })

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const p = clamp01(latest)
    const delta = (p - lastProgressRef.current) * 40
    lastProgressRef.current = p
    scrollBoostRef.current = Math.max(-1.3, Math.min(1.3, delta))
    smokeIntensityRef.current = 0.45 + p * 0.7

    const pct = Math.round(12 + p * 88)
    if (pctLabelRef.current) {
      pctLabelRef.current.textContent = `${pct}% BREWED`
    }
    if (ringCircleRef.current) {
      ringCircleRef.current.setAttribute(
        'stroke-dashoffset',
        (RING_CIRCUMFERENCE * (1 - pct / 100)).toFixed(2)
      )
    }

    const nextBeat = p < 0.34 ? 0 : p < 0.72 ? 1 : 2
    setActiveBeat((prev) => (prev === nextBeat ? prev : nextBeat))
  })

  // Track section visibility so only active clip decodes while section is in viewport
  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { rootMargin: '180px 0px', threshold: 0.01 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Decay scroll velocity smoothly when user stops scrolling
  useEffect(() => {
    let raf = 0
    const decay = () => {
      scrollBoostRef.current *= 0.92
      raf = requestAnimationFrame(decay)
    }
    raf = requestAnimationFrame(decay)
    return () => cancelAnimationFrame(raf)
  }, [])

  const displayedIndex = outletCam ? 2 : activeBeat

  // Play ONLY the active stage video when visible; pause all others to avoid overloading browser decoders
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return
      if (isVisible && idx === displayedIndex) {
        const p = vid.play()
        if (p && typeof p.catch === 'function') p.catch(() => {})
      } else if (!vid.paused) {
        vid.pause()
      }
    })
  }, [displayedIndex, isVisible])

  const animateToProgress = (targetProgress, duration = 1.0) => {
    manualAnimRef.current?.stop()
    setIsManualMode(true)
    manualAnimRef.current = animate(combinedProgress, targetProgress, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        window.setTimeout(() => setIsManualMode(false), 1600)
      },
    })
  }

  const triggerReplayPour = () => {
    manualAnimRef.current?.stop()
    setOutletCam(false)
    setIsManualMode(true)
    combinedProgress.set(0)
    const firstVid = videoRefs.current[0]
    if (firstVid) {
      try {
        firstVid.currentTime = 0
      } catch {
        // Ignore seek error if metadata not ready
      }
    }
    manualAnimRef.current = animate(combinedProgress, 0.94, {
      duration: 3.4,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        window.setTimeout(() => setIsManualMode(false), 1600)
      },
    })
  }

  const currentBeat = POUR_BEATS[displayedIndex]

  return (
    <section ref={containerRef} className="pour-section" aria-label="Scroll tea pouring craft cinema experience">
      <div className="pour-sticky">
        <div className="pour-copy">
          <Eyebrow light>The Art of the Bellam Pour</Eyebrow>
          <h2>
            Pure Bellam. <em>Golden Pour.</em>
          </h2>
          <p className="pour-lead">
            Consistent taste builds franchise trust. Scroll through or tap any stage to experience how every Majin Tea glass pours to perfection.
          </p>

          <div className="pour-tabs" role="tablist" aria-label="Brewing stages">
            {POUR_BEATS.map((beat, idx) => (
              <button
                key={beat.id}
                type="button"
                role="tab"
                aria-selected={displayedIndex === idx}
                className={`pour-tab ${displayedIndex === idx ? 'is-active' : ''}`}
                onClick={() => {
                  setOutletCam(false)
                  animateToProgress(beat.progress)
                }}
              >
                {beat.short}
              </button>
            ))}
          </div>

          <div className="pour-spotlight">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBeat.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <div className="pour-spotlight-tag">{currentBeat.tag}</div>
                <h3>{currentBeat.title}</h3>
                <p>{currentBeat.desc}</p>
                <div className="pour-spotlight-proof">
                  <CheckCircle2 size={15} />
                  <span>{currentBeat.proof}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pour-bar-track" aria-hidden="true">
              <motion.div className="pour-bar-fill" style={{ scaleX: progressBarScaleX }} />
            </div>
          </div>

          <div className="pour-actions">
            <a
              className="button button-cream"
              href={whatsappUrl(
                'Hello Majin Tea, I would like to sample your Thati Bellam Tea & receive the franchise brochure.'
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> Book a Tasting Visit
            </a>
            <button
              type="button"
              onClick={triggerReplayPour}
              className="button button-outline"
              style={{ color: 'var(--gold-soft)', borderColor: 'rgba(227,168,75,0.45)' }}
            >
              <RotateCcw size={14} /> Replay Pour
            </button>
          </div>
        </div>

        <div className="pour-visual-card">
          <div className="pour-meter">
            <span className="pour-live-pill">
              <motion.span
                style={{ display: 'inline-flex' }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Flame size={13} color="#E3A84B" />
              </motion.span>
              <span>Live Brew · {currentBeat.temp}</span>
            </span>

            <span className="pour-ring-readout">
              <svg className="pour-ring-svg" width="32" height="32" viewBox="0 0 34 34" aria-hidden="true">
                <circle cx="17" cy="17" r={RING_RADIUS} stroke="rgba(227,168,75,0.22)" strokeWidth="2.5" fill="none" />
                <circle
                  ref={ringCircleRef}
                  cx="17"
                  cy="17"
                  r={RING_RADIUS}
                  stroke="#E3A84B"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE * 0.86}
                  transform="rotate(-90 17 17)"
                />
              </svg>
              <strong ref={pctLabelRef}>14% BREWED</strong>
            </span>
          </div>

          <div className="pour-cinema-stage">
            <motion.div
              className="pour-amber-glow"
              style={{ opacity: glowOpacity }}
              aria-hidden="true"
            />

            <motion.div className="pour-video-viewport" style={{ scale: cameraScale }}>
              {POUR_BEATS.map((beat, idx) => (
                <video
                  key={beat.id}
                  ref={(el) => {
                    videoRefs.current[idx] = el
                  }}
                  className={`pour-video-layer ${displayedIndex === idx ? 'is-visible' : ''} ${
                    idx === 2 ? 'is-warm-graded' : ''
                  }`}
                  src={beat.videoUrl}
                  poster={beat.posterUrl}
                  loop
                  muted
                  playsInline
                  preload={idx === 0 ? 'auto' : 'metadata'}
                  aria-label={beat.caption}
                />
              ))}
            </motion.div>

            <div className="pour-vignette-mask" aria-hidden="true" />
            <SpiceEmberCanvas scrollBoostRef={scrollBoostRef} count={14} />
            <WebGLSmokeCanvas
              className="pour-webgl-smoke"
              intensityRef={smokeIntensityRef}
              scrollBoostRef={scrollBoostRef}
            />

            <div className="pour-hud-bottom">
              <div className="pour-hud-caption">
                <ThermometerSun size={14} color="#E3A84B" />
                <span>{currentBeat.caption}</span>
              </div>

              <button
                type="button"
                className={`pour-cam-switch ${outletCam ? 'is-outlet' : ''}`}
                onClick={() => setOutletCam((prev) => !prev)}
                title="Switch between Brew Craft Stages and Real Indian Outlet Chai Pour"
              >
                <Camera size={13} />
                <span>{outletCam ? 'Back to Stage' : 'Outlet Chai Cam'}</span>
              </button>
            </div>
          </div>

          <div className="pour-hint">
            <Sparkles size={13} color="#E3A84B" />
            <span>Scroll steadily or tap any stage to watch the live pour</span>
          </div>
        </div>
      </div>
    </section>
  )
}
