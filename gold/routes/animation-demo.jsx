import { createFileRoute } from '@tanstack/react-router'
import AnimationDemo from '../extras/AnimationDemo'

export const Route = createFileRoute('/animation-demo')({
  component: AnimationDemo,
})
