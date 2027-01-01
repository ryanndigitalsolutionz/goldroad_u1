import { createFileRoute } from '@tanstack/react-router'
import AdminSettings from '../features/administration/AdminSettings'

export const Route = createFileRoute('/admin/settings')({
  component: AdminSettings,
})
