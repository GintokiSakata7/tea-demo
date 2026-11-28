import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Camera, CheckCircle2, Flame, MessageCircle, RotateCcw, Sparkles, ThermometerSun } from 'lucide-react'
import { useStore } from '../store'
import { Eyebrow } from './UI'
import WebGLSmokeCanvas from './WebGLSmokeCanvas'

const POUR_BEATS = [
  {
    id: 0,
    short: '01 · Jaggery Melt',
    progress: 0.14,
    fillTarget: 32,
    temp: '89°C',
    tag: 'Stage 01 · Purity',
    title: 'Pure Thati Bellam, zero white sugar.',
    desc: 'Slow-melted palm jaggery infuses mineral-rich warmth and natural caramel depth before tea ever meets the glass.',
    proof: '100% Farm-Sourced Palm Jaggery',
    videoUrl: 'https://assets.mixkit.co/videos/9267/9267-720.mp4',
    posterUrl: 'https://assets.mixkit.co/videos/9267/9267-thumb-720-0.jpg',
    caption: 'Slow-dissolving palm jaggery caramel infusion',
  },
  {
    id: 1,
    short: '02 · Golden Pour',
    progress: 0.55,
    fillTarget: 76,
    temp: '94°C',
    tag: 'Stage 02 · Craft',
    title: 'Calibrated brass-kettle infusion.',
    desc: 'Assam CTC leaves, crushed ginger, and green cardamom simmer to a precise strength — identical across every Majin outlet without chef guesswork.',
    proof: 'Zero Chef Dependency · Standardized SOP',
    videoUrl: 'https://assets.mixkit.co/videos/9369/9369-720.mp4',
    posterUrl: 'https://assets.mixkit.co/videos/9369/9369-thumb-720-0.jpg',
    outletVideoUrl: 'https://cdn.coverr.co/videos/coverr-pouring-chai-tea-into-cups-4442/720p.mp4',
    outletPosterUrl: 'https://cdn.coverr.co/videos/coverr-pouring-chai-tea-into-cups-4442/thumbnail?width=720',
    caption: 'Precision golden pour with zero flavour drift',
  },
  {
    id: 2,
    short: '03 · Steam & Repeat',
    progress: 0.92,
    fillTarget: 100,
    temp: '86°C',
    tag: 'Stage 03 · Trust',
    title: 'Aromatic finish customers return for.',
    desc: 'Velvety froth and hot spice steam turn morning walkers and office commuters into twice-a-day regulars — driving reliable daily cup volume.',
    proof: 'Built for High Daily Repeat Footfall',
    videoUrl: 'https://assets.mixkit.co/videos/45086/45086-720.mp4',
    posterUrl: 'https://assets.mixkit.co/videos/45086/45086-thumb-720-0.jpg',
    caption: 'Rich aromatic steam baked into every serve',
  },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))

function SpiceEmberCanvas({ scrollBoostRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const embers = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + (i % 4) * 0.65,
      speedY: 0.0007 + (i % 5) * 0.00028,
      drift: 0.00035 * (i % 2 === 0 ? 1 : -1),
      phase: i * 0.7,
      alpha: 0.25 + (i % 3) * 0.2,
    }))

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.clientWidth || 440
      canvas.height = parent.clientHeight || 400
    }
    resize()
    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    let raf = 0
    let t = 0
    const render = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      t += 0.02
      const boost = Math.abs(scrollBoostRef?.current || 0)

      for (const e of embers) {
        if (!reducedMotion) {
          e.y -= e.speedY * (1 + boost * 2.2)
          e.x += Math.sin(t + e.phase) * 0.00045 + e.drift * (1 + boost)
          if (e.y < -0.05) {
            e.y = 1.04
            e.x = 0.1 + Math.random() * 0.8
          }
          if (e.x < 0 || e.x > 1) e.x = 0.5
        }
        const px = e.x * w
        const py = e.y * h
        const glow = ctx.createRadialGradient(px, py, 0, px, py, e.r * 4.5)
        glow.addColorStop(0, `rgba(255, 234, 184, ${e.alpha})`)
        glow.addColorStop(0.5, `rgba(227, 168, 75, ${(e.alpha * 0.4).toFixed(2)})`)
        glow.addColorStop(1, 'rgba(227, 168, 75, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(px, py, e.r * 4.5, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(render)
      }
    }

    render()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [scrollBoostRef])

  return <canvas ref={canvasRef} className="pour-ember-canvas" aria-hidden="true" />
}

export default function TeaPourShowcase() {
  const containerRef = useRef(null)
  const videoRefs = useRef([])
  const scrollBoostRef = useRef(0)
  const lastProgressRef = useRef(0)
  const { whatsappUrl } = useStore()

  const [fillPct, setFillPct] = useState(14)
  const [activeBeat, setActiveBeat] = useState(0)
  const [outletMode, setOutletMode] = useState(false)
  const [isManualMode, setIsManualMode] = useState(false)
  const [glowStrength, setGlowStrength] = useState(0.55)
  const [smokeStrength, setSmokeStrength] = useState(0.55)
  const [cameraScale, setCameraScale] = useState(1.02)
  const manualAnimRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const combinedProgress = useMotionValue(0)
  const smoothProgress = useSpring(combinedProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isManualMode) {
      combinedProgress.set(latest)
    }
  })

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const p = clamp01(latest)
    const delta = (p - lastProgressRef.current) * 45
    lastProgressRef.current = p
    scrollBoostRef.current = Math.max(-1.6, Math.min(1.6, delta))

    const pct = Math.round(12 + p * 88)
    setFillPct(pct)
    setGlowStrength(0.42 + Math.sin(p * Math.PI) * 0.45 + p * 0.2)
    setSmokeStrength(0.4 + p * 0.8)
    setCameraScale(1.02 + p * 0.07)

    if (p < 0.34) setActiveBeat(0)
    else if (p < 0.72) setActiveBeat(1)
    else setActiveBeat(2)
  })

  // Decay scroll velocity wind smoothly when scrolling stops
  useEffect(() => {
    let raf = 0
    const decay = () => {
      scrollBoostRef.current *= 0.92
      raf = requestAnimationFrame(decay)
    }
    raf = requestAnimationFrame(decay)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Restart the newly active video cleanly from frame 0 so the pour opens smoothly
  useEffect(() => {
    const activeVideo = videoRefs.current[activeBeat]
    if (activeVideo) {
      try {
        activeVideo.currentTime = 0
        const p = activeVideo.play()
        if (p && typeof p.catch === 'function') p.catch(() => {})
      } catch {
        // Ignore browser autoplay restrictions if any
      }
    }
  }, [activeBeat, outletMode])

  const animateToProgress = (targetProgress, duration = 1.05) => {
    manualAnimRef.current?.stop()
    setIsManualMode(true)
    manualAnimRef.current = animate(combinedProgress, targetProgress, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        window.setTimeout(() => setIsManualMode(false), 1800)
      },
    })
  }

  const triggerReplayPour = () => {
    manualAnimRef.current?.stop()
    setIsManualMode(true)
    combinedProgress.set(0)
    const firstVid = videoRefs.current[0]
    if (firstVid) {
      firstVid.currentTime = 0
    }
    manualAnimRef.current = animate(combinedProgress, 0.94, {
      duration: 3.6,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        window.setTimeout(() => setIsManualMode(false), 1800)
      },
    })
  }

  const currentBeat = POUR_BEATS[activeBeat]
  const ringCircumference = 2 * Math.PI * 14
  const ringOffset = ringCircumference * (1 - fillPct / 100)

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
                aria-selected={activeBeat === idx}
                className={`pour-tab ${activeBeat === idx ? 'is-active' : ''}`}
                onClick={() => animateToProgress(beat.progress)}
              >
                {beat.short}
              </button>
            ))}
          </div>

          <div className="pour-spotlight">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBeat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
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
              <div className="pour-bar-fill" style={{ width: `${Math.max(8, fillPct)}%` }} />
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
                animate={{ scale: [1, 1.22, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Flame size={13} color="#E3A84B" />
              </motion.span>
              <span>Live Brew · {currentBeat.temp}</span>
            </span>

            <span className="pour-ring-readout">
              <svg className="pour-ring-svg" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                <circle cx="17" cy="17" r="14" stroke="rgba(227,168,75,0.22)" strokeWidth="2.5" fill="none" />
                <circle
                  cx="17"
                  cy="17"
                  r="14"
                  stroke="#E3A84B"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  transform="rotate(-90 17 17)"
                />
              </svg>
              <strong>{fillPct}% Brewed</strong>
            </span>
          </div>

          <div className="pour-cinema-stage">
            {/* Ambient warm radial light modulated by scroll */}
            <div
              className="pour-amber-glow"
              style={{ opacity: glowStrength }}
              aria-hidden="true"
            />

            {/* Synchronized Real HD Video Layers */}
            <div
              className="pour-video-viewport"
              style={{ transform: `scale(${cameraScale.toFixed(3)})` }}
            >
              {POUR_BEATS.map((beat, idx) => {
                const useOutlet = idx === 1 && outletMode && beat.outletVideoUrl
                const videoSrc = useOutlet ? beat.outletVideoUrl : beat.videoUrl
                const posterSrc = useOutlet ? beat.outletPosterUrl : beat.posterUrl
                const isActive = activeBeat === idx

                return (
                  <video
                    key={`${beat.id}-${useOutlet ? 'outlet' : 'studio'}`}
                    ref={(el) => {
                      videoRefs.current[idx] = el
                    }}
                    className={`pour-video-layer ${isActive ? 'is-visible' : ''} ${useOutlet ? 'is-warm-graded' : ''}`}
                    src={videoSrc}
                    poster={posterSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-label={beat.caption}
                  />
                )
              })}
            </div>

            {/* Organic radial vignette dissolving video borders seamlessly into dark roast card */}
            <div className="pour-vignette-mask" aria-hidden="true" />

            {/* Floating golden spice & palm jaggery embers */}
            <SpiceEmberCanvas scrollBoostRef={scrollBoostRef} />

            {/* Real-time GPU WebGL Volumetric Perlin FBM Smoke rising over glass */}
            <WebGLSmokeCanvas
              className="pour-webgl-smoke"
              intensity={smokeStrength}
              scrollBoostRef={scrollBoostRef}
            />

            {/* Interactive Cinema HUD Bar */}
            <div className="pour-hud-bottom">
              <div className="pour-hud-caption">
                <ThermometerSun size={14} color="#E3A84B" />
                <span>{currentBeat.caption}</span>
              </div>

              <button
                type="button"
                className={`pour-cam-switch ${outletMode ? 'is-outlet' : ''}`}
                onClick={() => {
                  setOutletMode((prev) => !prev)
                  if (activeBeat !== 1) animateToProgress(0.55, 0.7)
                }}
                title="Switch between Studio Slow-Mo Pour and Real Indian Outlet Chai Pour"
              >
                <Camera size={13} />
                <span>{outletMode ? 'Outlet Chai Cam' : 'Switch to Outlet Pour'}</span>
              </button>
            </div>
          </div>

          <div className="pour-hint">
            <Sparkles size={13} color="#E3A84B" />
            <span>Scroll through the 3 brew chapters or switch cameras to see authentic chai pouring</span>
          </div>
        </div>
      </div>
    </section>
  )
}
