import { createFileRoute } from '@tanstack/react-router'
import Payments from '../features/workspace/Payments'

export const Route = createFileRoute('/workspace/payments')({
  component: Payments,
})
