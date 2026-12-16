import { createFileRoute } from '@tanstack/react-router'
import DescribeSite from '../features/customer-journey/DescribeSite'

export const Route = createFileRoute('/describe-your-site')({
  component: DescribeSite,
})