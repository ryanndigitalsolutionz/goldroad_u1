import { createFileRoute } from '@tanstack/react-router'
import CustomerView from '../features/administration/CustomerView'

export const Route = createFileRoute('/admin/customers')({
  component: CustomerView,
})
