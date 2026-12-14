import { createFileRoute } from '@tanstack/react-router'
import AnimationDemo from '../features/hero-page/AnimationDemo'

export const Route = createFileRoute('/animation-demo')({
  component: AnimationDemo,
})
