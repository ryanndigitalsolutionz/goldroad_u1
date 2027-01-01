import { createFileRoute } from '@tanstack/react-router'
import RequestsSupport from '../features/administration/RequestsSupport'

export const Route = createFileRoute('/admin/requests')({
  component: RequestsSupport,
})
