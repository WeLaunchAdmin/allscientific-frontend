import { api } from '../api'
import { usePolling } from '../hooks/usePolling'
import { PageHeader } from '../components/PageHeader'
import { StatusChip } from '../components/StatusChip'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function WorkOrders() {
  const { data, loading } = usePolling(api.workOrders)

  return (
    <div>
      <PageHeader kicker="UTILIZECORE" title="Work Orders" />
      <div className="px-8 pb-8">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Number</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Scheduled</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(data ?? []).map((wo) => (
                <TableRow key={wo.id}>
                  <TableCell className="font-mono text-primary">{wo.number}</TableCell>
                  <TableCell><StatusChip status={wo.status} /></TableCell>
                  <TableCell className="font-mono text-xs">{wo.priority ?? '—'}</TableCell>
                  <TableCell className="max-w-[280px]">
                    <p className="truncate">{wo.description ?? '—'}</p>
                  </TableCell>
                  <TableCell>
                    {wo.technician?.name ?? <span className="text-muted">Unassigned</span>}
                  </TableCell>
                  <TableCell>{wo.vehicle?.name ?? '—'}</TableCell>
                  <TableCell>
                    <p>{wo.location?.name ?? '—'}</p>
                    <p className="text-xs text-muted">{wo.location?.address}</p>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {wo.scheduledAt
                      ? new Date(wo.scheduledAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
                      : '—'}
                  </TableCell>
                </TableRow>
              ))}
              {!loading && (data ?? []).length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center text-muted">
                    No work orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  )
}
