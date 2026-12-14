import LottieAnimation from './LottieAnimation'
import loadingAnimation from '../../animations/loading.json'

export default function Spinner({
  size = 48,
  className = '',
}) {
  return (
    <span
      className={['inline-flex items-center justify-center', className].join(' ')}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <LottieAnimation
        animationData={loadingAnimation}
        autoplay
        loop
      />
    </span>
  )
}
