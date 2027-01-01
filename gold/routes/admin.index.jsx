import { createFileRoute } from '@tanstack/react-router'
import AdminOverview from '../features/administration/AdminOverview'

export const Route = createFileRoute('/admin/')({
  component: AdminOverview,
})
