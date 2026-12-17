import { createFileRoute } from '@tanstack/react-router'
import MyProjects from '../features/workspace/MyProjects'

export const Route = createFileRoute('/workspace/projects')({
  component: MyProjects,
})
