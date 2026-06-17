import { api } from '../api'
import { usePolling } from '../hooks/usePolling'
import { PageHeader } from '../components/PageHeader'
import { StatusChip } from '../components/StatusChip'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'

export function Technicians() {
  const { data, loading } = usePolling(api.technicians)

  return (
    <div>
      <PageHeader kicker="WORKFORCE" title="Technicians" />
      <div className="px-8 pb-8">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Verizon Driver</TableHead>
                <TableHead>Assigned Vehicle</TableHead>
                <TableHead className="text-right">Open Work Orders</TableHead>
                <TableHead>Last GPS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(data ?? []).map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-semibold">{t.name}</TableCell>
                  <TableCell><StatusChip status={t.status} /></TableCell>
                  <TableCell>
                    <p>{t.phone ?? '—'}</p>
                    <p className="text-xs text-muted">{t.email}</p>
                  </TableCell>
                  <TableCell>
                    {t.driver?.name ?? <span className="text-muted">Not mapped</span>}
                  </TableCell>
                  <TableCell>
                    {t.vehicle ? (
                      <span className="flex items-center gap-2">
                        {t.vehicle.name}
                        <StatusChip status={t.vehicle.status} />
                      </span>
                    ) : (
                      <span className="text-muted">Not mapped</span>
                    )}
                  </TableCell>
                  <TableCell
                    className={cn(
                      'text-right font-mono font-semibold',
                      t.openWorkOrders > 0 ? 'text-primary' : 'text-muted',
                    )}
                  >
                    {t.openWorkOrders}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted">
                    {t.vehicle?.lastGpsAt ? new Date(t.vehicle.lastGpsAt).toLocaleTimeString() : '—'}
                  </TableCell>
                </TableRow>
              ))}
              {!loading && (data ?? []).length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-8 text-center text-muted">
                    No technicians found.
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
