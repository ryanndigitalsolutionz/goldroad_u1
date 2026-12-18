import { createFileRoute } from '@tanstack/react-router'
import MyWebsite from '../features/workspace/MyWebsite'

export const Route = createFileRoute('/workspace/website')({
  component: MyWebsite,
})