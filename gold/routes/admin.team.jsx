import { createFileRoute } from '@tanstack/react-router'
import TeamManagement from '../features/administration/TeamManagement'

export const Route = createFileRoute('/admin/team')({
  component: TeamManagement,
})
