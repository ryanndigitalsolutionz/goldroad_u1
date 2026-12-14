import { createFileRoute } from '@tanstack/react-router'
import Welcome from '../features/hero-page/introduction/Welcome'

export const Route = createFileRoute('/')({
  component: Welcome,
})

