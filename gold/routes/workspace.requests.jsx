import { createFileRoute } from '@tanstack/react-router'
import RequestsSupport from '../features/workspace/RequestsSupport'

export const Route = createFileRoute('/workspace/requests')({
  component: RequestsSupport,
})
