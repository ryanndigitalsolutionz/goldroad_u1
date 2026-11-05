import { createFileRoute } from '@tanstack/react-router'
import Login from '../features/authentication/Login'

const VALID_ROLES = new Set(['client', 'freelancer', 'business'])

function normalizeRole(value) {
  return typeof value === 'string' && VALID_ROLES.has(value) ? value : undefined
}

export const Route = createFileRoute('/login')({
  validateSearch: (search) => ({
    role: normalizeRole(search.role),
  }),
  component: LoginRoute,
})

function LoginRoute() {
  const { role } = Route.useSearch()
  return <Login role={role ?? null} />
}
