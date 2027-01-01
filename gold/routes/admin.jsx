import { createFileRoute } from '@tanstack/react-router'
import AdminWorkspace from '../features/administration/AdminWorkspace'

export const Route = createFileRoute('/admin')({
  component: AdminWorkspace,
})
