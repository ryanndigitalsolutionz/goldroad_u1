import LottieAnimation from './LottieAnimation'
import loadingAnimation from '../../animations/Loading Animation.json'

export default function Loader({
  size = 140,
  fullscreen = false,
  className = '',
}) {
  return (
    <div
      className={[
        'flex items-center justify-center',
        fullscreen ? 'min-h-screen w-full' : '',
        className,
      ].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      <div style={{ width: size, height: size }}>
        <LottieAnimation
          animationData={loadingAnimation}
          autoplay
          loop
        />
      </div>
    </div>
  )
}
