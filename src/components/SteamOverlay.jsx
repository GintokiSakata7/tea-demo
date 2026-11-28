import WebGLSmokeCanvas from './WebGLSmokeCanvas'

export default function SteamOverlay({
  className = '',
  top = '18%',
  left = '50%',
  width = 220,
  height = 230,
  intensity = 1,
}) {
  return (
    <div
      className={`steam-overlay ${className}`}
      style={{
        top,
        left,
        width,
        height,
        transform: 'translateX(-50%)',
      }}
      aria-hidden="true"
    >
      <WebGLSmokeCanvas intensity={intensity} />
    </div>
  )
}
