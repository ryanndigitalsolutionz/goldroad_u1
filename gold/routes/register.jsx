import { createFileRoute } from '@tanstack/react-router'
import Register from '../features/authentication/Register'

const VALID_ROLES = new Set(['client', 'freelancer', 'business'])

function normalizeRole(value) {
  return typeof value === 'string' && VALID_ROLES.has(value) ? value : undefined
}

export const Route = createFileRoute('/register')({
  validateSearch: (search) => ({
    role: normalizeRole(search.role),
  }),
  component: RegisterRoute,
})

function RegisterRoute() {
  const { role } = Route.useSearch()
  return <Register role={role ?? null} />
}
