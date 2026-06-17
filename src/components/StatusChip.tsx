import { Badge } from '@/components/ui/badge'

const VARIANTS: Record<string, 'info' | 'warning' | 'success' | 'destructive' | 'muted'> = {
  OPEN: 'info',
  SCHEDULED: 'info',
  DISPATCHED: 'warning',
  EN_ROUTE: 'warning',
  IN_PROGRESS: 'warning',
  COMPLETED: 'success',
  ACTIVE: 'success',
  INACTIVE: 'muted',
  CANCELLED: 'destructive',
}

export function StatusChip({ status }: { status: string }) {
  return <Badge variant={VARIANTS[status] ?? 'muted'}>{status.replace(/_/g, ' ')}</Badge>
}
