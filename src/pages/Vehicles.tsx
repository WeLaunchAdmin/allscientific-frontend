import { api } from '../api'
import { usePolling } from '../hooks/usePolling'
import { PageHeader } from '../components/PageHeader'
import { StatusChip } from '../components/StatusChip'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Vehicles() {
  const { data, loading } = usePolling(api.vehicles)

  return (
    <div>
      <PageHeader kicker="VERIZON CONNECT" title="Vehicles" />
      <div className="px-8 pb-8">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Plate</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead className="text-right">Speed</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Last GPS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(data ?? []).map((v) => (
                <TableRow key={v.id}>
                  <TableCell>
                    <p className="font-semibold">{v.name}</p>
                    <p className="text-xs text-muted">{[v.make, v.model].filter(Boolean).join(' ')}</p>
                  </TableCell>
                  <TableCell><StatusChip status={v.status} /></TableCell>
                  <TableCell className="font-mono text-xs">{v.licensePlate ?? '—'}</TableCell>
                  <TableCell>{v.driver?.name ?? <span className="text-muted">Not mapped</span>}</TableCell>
                  <TableCell>{v.technician?.name ?? <span className="text-muted">Not mapped</span>}</TableCell>
                  <TableCell className="text-right font-mono">
                    {v.speedMph != null ? `${Math.round(v.speedMph)} mph` : '—'}
                  </TableCell>
                  <TableCell className="font-mono text-[0.72rem] text-muted">
                    {v.latitude != null && v.longitude != null
                      ? `${v.latitude.toFixed(4)}, ${v.longitude.toFixed(4)}`
                      : '—'}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted">
                    {v.lastGpsAt ? new Date(v.lastGpsAt).toLocaleTimeString() : '—'}
                  </TableCell>
                </TableRow>
              ))}
              {!loading && (data ?? []).length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center text-muted">
                    No vehicles found.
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
