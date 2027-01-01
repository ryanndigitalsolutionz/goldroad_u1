import { createFileRoute } from '@tanstack/react-router'
import Projects from '../features/administration/Projects'

export const Route = createFileRoute('/admin/projects')({
  component: Projects,
})
