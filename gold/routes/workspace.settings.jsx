import { createFileRoute } from '@tanstack/react-router'
import AccountSettings from '../features/workspace/AccountSettings'

export const Route = createFileRoute('/workspace/settings')({
  component: AccountSettings,
})
