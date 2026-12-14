import { DotLottieReact } from '@lottiefiles/dotlottie-react'

export default function LottieAnimation({
  src,
  animationData,
  autoplay = true,
  loop = true,
  speed = 1,
  className = '',
  style = {},
}) {
  return (
    <div
      className={className}
      style={{
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      <DotLottieReact
        src={src}
        data={animationData}
        autoplay={autoplay}
        loop={loop}
        speed={speed}
      />
    </div>
  )
}
