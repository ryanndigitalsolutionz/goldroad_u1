import { createFileRoute } from '@tanstack/react-router'
import Home from '../extras/Home'

export const Route = createFileRoute('/home')({
  component: Home,
})
