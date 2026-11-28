import { useEffect, useRef } from 'react'
import {
  Clock,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three'

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uWind;
  uniform vec3 uTint;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float rise = uv.y;
    float curl = sin(rise * 5.2 - uTime * 0.95) * 0.09 * (0.3 + rise);
    float windShift = uWind * rise * 0.14;

    vec2 q = vec2(
      (uv.x - 0.5 - curl - windShift) * mix(3.4, 1.85, rise),
      uv.y * 2.6 - uTime * 0.55
    );

    float n1 = fbm(q);
    float n2 = fbm(q * 1.45 - vec2(uTime * 0.16, uTime * 0.42) + n1 * 0.65);
    float density = smoothstep(0.36, 0.86, mix(n1, n2, 0.55));

    float halfWidth = mix(0.22, 0.46, rise);
    float horizDist = abs(uv.x - 0.5 - curl * 0.65) / halfWidth;
    float horizMask = 1.0 - smoothstep(0.28, 1.0, horizDist);
    float vertMask = smoothstep(0.02, 0.22, rise) * (1.0 - smoothstep(0.55, 1.0, rise));

    float alpha = density * horizMask * vertMask * 0.54 * uIntensity;
    gl_FragColor = vec4(uTint * (0.85 + 0.15 * density), clamp(alpha, 0.0, 0.72));
  }
`

function initCanvas2DFallback(canvas, getIntensity, windRef, inViewRef) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const puffs = Array.from({ length: 16 }, (_, i) => ({
    x: 0.35 + ((i * 0.17) % 0.3),
    y: 0.85 - (i / 16) * 0.85,
    r: 22 + (i % 5) * 10,
    vy: 0.0022 + (i % 4) * 0.0006,
    phase: i * 1.3,
  }))

  let raf = 0
  let t = 0
  const draw = () => {
    if (inViewRef.current) {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      t += 0.016
      const inten = Math.max(0.15, getIntensity())
      const wind = windRef.current

      for (const p of puffs) {
        p.y -= p.vy * (0.85 + inten * 0.3)
        if (p.y < -0.15) {
          p.y = 0.92
          p.x = 0.38 + Math.random() * 0.24
        }
        const prog = 1 - Math.max(0, Math.min(1, p.y))
        const px = (p.x + Math.sin(t * 1.2 + p.phase + prog * 3) * 0.055 + wind * prog * 0.08) * w
        const py = p.y * h
        const rad = p.r * (0.8 + prog * 1.15)
        const alpha = Math.sin(prog * Math.PI) * 0.24 * inten

        const grad = ctx.createRadialGradient(px, py, rad * 0.1, px, py, rad)
        grad.addColorStop(0, `rgba(255, 238, 206, ${alpha.toFixed(3)})`)
        grad.addColorStop(0.55, `rgba(247, 218, 170, ${(alpha * 0.45).toFixed(3)})`)
        grad.addColorStop(1, 'rgba(247, 218, 170, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(px, py, rad, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    raf = requestAnimationFrame(draw)
  }
  raf = requestAnimationFrame(draw)
  return () => cancelAnimationFrame(raf)
}

export function SpiceEmberCanvas({ scrollBoostRef = null, count = 16 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const inViewRef = { current: true }
    const embers = Array.from({ length: count }, (_, i) => ({
      x: 0.12 + ((i * 0.37) % 0.76),
      y: (i * 0.19) % 1,
      r: 0.65 + (i % 3) * 0.35,
      speedY: 0.00055 + (i % 5) * 0.0002,
      drift: 0.00025 * (i % 2 === 0 ? 1 : -1),
      phase: i * 0.85,
      alpha: 0.2 + (i % 3) * 0.14,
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

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = Boolean(entry?.isIntersecting)
      },
      { threshold: 0.05 }
    )
    io.observe(canvas)

    let raf = 0
    let t = 0
    const render = () => {
      if (inViewRef.current || reducedMotion) {
        const w = canvas.width
        const h = canvas.height
        ctx.clearRect(0, 0, w, h)
        t += 0.018
        const boost = Math.abs(scrollBoostRef?.current || 0)

        for (const e of embers) {
          if (!reducedMotion) {
            e.y -= e.speedY * (1 + boost * 1.8)
            e.x += Math.sin(t + e.phase) * 0.00032 + e.drift * (1 + boost * 0.8)
            if (e.y < -0.05) {
              e.y = 1.04
              e.x = 0.14 + Math.random() * 0.72
            }
            if (e.x < 0 || e.x > 1) e.x = 0.5
          }
          const px = e.x * w
          const py = e.y * h
          const glow = ctx.createRadialGradient(px, py, 0, px, py, e.r * 3)
          glow.addColorStop(0, `rgba(255, 232, 178, ${e.alpha})`)
          glow.addColorStop(0.55, `rgba(227, 168, 75, ${(e.alpha * 0.35).toFixed(2)})`)
          glow.addColorStop(1, 'rgba(227, 168, 75, 0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(px, py, e.r * 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(render)
      }
    }

    render()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [count, scrollBoostRef])

  return <canvas ref={canvasRef} className="pour-ember-canvas" aria-hidden="true" />
}

export default function WebGLSmokeCanvas({
  className = '',
  style,
  intensity = 1,
  intensityRef = null,
  tint = [1.0, 0.92, 0.78],
  scrollBoostRef = null,
}) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const localIntensityRef = useRef(intensity)
  const windRef = useRef(0)

  useEffect(() => {
    localIntensityRef.current = intensity
  }, [intensity])

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const getTargetIntensity = () => (intensityRef ? intensityRef.current : localIntensityRef.current)
    const inViewRef = { current: true }

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = Boolean(entry?.isIntersecting)
      },
      { threshold: 0.05 }
    )
    io.observe(wrap)

    const setSize = () => {
      const rect = wrap.getBoundingClientRect()
      const w = Math.max(120, Math.round(rect.width))
      const h = Math.max(120, Math.round(rect.height))
      canvas.width = w
      canvas.height = h
      return { w, h }
    }

    const { w: initW, h: initH } = setSize()

    let cleanup = null
    let renderer = null
    let geometry = null
    let material = null
    let rafId = 0

    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      renderer.setSize(initW, initH, false)

      const scene = new Scene()
      const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
      camera.position.z = 1

      geometry = new PlaneGeometry(2, 2)
      const uniforms = {
        uTime: { value: 2.4 },
        uIntensity: { value: getTargetIntensity() },
        uWind: { value: 0 },
        uTint: { value: new Vector3(tint[0], tint[1], tint[2]) },
      }
      material = new ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
      })

      const mesh = new Mesh(geometry, material)
      scene.add(mesh)

      const ro = new ResizeObserver(() => {
        const rect = wrap.getBoundingClientRect()
        const rw = Math.max(120, Math.round(rect.width))
        const rh = Math.max(120, Math.round(rect.height))
        renderer?.setSize(rw, rh, false)
      })
      ro.observe(wrap)

      if (reducedMotion) {
        renderer.render(scene, camera)
        cleanup = () => {
          ro.disconnect()
        }
      } else {
        const clock = new Clock()
        const animateFrame = () => {
          const dt = Math.min(clock.getDelta(), 0.05)
          if (inViewRef.current) {
            const targetWind = scrollBoostRef?.current || 0
            windRef.current += (targetWind - windRef.current) * 0.08
            uniforms.uTime.value += dt * (1 + Math.abs(windRef.current) * 0.55)
            uniforms.uIntensity.value += (getTargetIntensity() - uniforms.uIntensity.value) * 0.08
            uniforms.uWind.value = windRef.current
            renderer.render(scene, camera)
          }
          rafId = requestAnimationFrame(animateFrame)
        }
        rafId = requestAnimationFrame(animateFrame)

        cleanup = () => {
          cancelAnimationFrame(rafId)
          ro.disconnect()
        }
      }
    } catch {
      if (!reducedMotion) {
        cleanup = initCanvas2DFallback(canvas, getTargetIntensity, windRef, inViewRef)
      }
    }

    return () => {
      io.disconnect()
      cleanup?.()
      geometry?.dispose()
      material?.dispose()
      renderer?.dispose()
    }
  }, [intensityRef, scrollBoostRef, tint])

  return (
    <div
      ref={wrapRef}
      className={`webgl-smoke-wrap ${className}`}
      style={style}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="webgl-smoke-canvas" />
    </div>
  )
}
