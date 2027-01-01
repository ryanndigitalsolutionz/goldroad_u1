import { createFileRoute } from '@tanstack/react-router'
import PaymentRecords from '../features/administration/PaymentRecords'

export const Route = createFileRoute('/admin/payments')({
  component: PaymentRecords,
})
