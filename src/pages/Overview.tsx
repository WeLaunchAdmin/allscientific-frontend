import { ClipboardList, Truck, HardHat, CheckCircle2 } from 'lucide-react'
import { api } from '../api'
import { usePolling } from '../hooks/usePolling'
import { PageHeader } from '../components/PageHeader'
import { StatusChip } from '../components/StatusChip'
import { Card, CardHeader } from '@/components/ui/card'

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
  accent: string
}) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="absolute top-0 left-0 h-0.5 w-full" style={{ background: accent }} />
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[0.65rem] tracking-[0.14em] text-muted">{label}</p>
          <p className="mt-1 font-mono text-4xl font-semibold">{value}</p>
        </div>
        <div className="opacity-85" style={{ color: accent }}>
          {icon}
        </div>
      </div>
    </Card>
  )
}

export function Overview() {
  const { data: summary } = usePolling(api.summary)
  const { data: workOrders } = usePolling(api.workOrders)

  const recent = (workOrders ?? []).slice(0, 6)

  return (
    <div>
      <PageHeader
        kicker="OPERATIONS"
        title="Overview"
        right={
          summary?.lastSyncAt ? (
            <p className="font-mono text-[0.7rem] text-muted">
              LAST SYNC {new Date(summary.lastSyncAt).toLocaleTimeString()}
            </p>
          ) : null
        }
      />
      <div className="grid gap-5 px-8 pb-8">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          <StatCard label="ACTIVE WORK ORDERS" value={summary?.activeWorkOrders ?? '—'} icon={<ClipboardList />} accent="#3fb6ff" />
          <StatCard label="ACTIVE VEHICLES" value={summary?.activeVehicles ?? '—'} icon={<Truck />} accent="#ffb224" />
          <StatCard label="ACTIVE TECHNICIANS" value={summary?.activeTechnicians ?? '—'} icon={<HardHat />} accent="#3dd68c" />
          <StatCard label="COMPLETED TODAY" value={summary?.completedToday ?? '—'} icon={<CheckCircle2 />} accent="#3dd68c" />
        </div>

        <Card>
          <CardHeader>RECENT WORK ORDERS</CardHeader>
          {recent.map((wo) => (
            <div
              key={wo.id}
              className="flex items-center gap-4 border-b border-border/50 px-5 py-3 last:border-b-0"
            >
              <span className="min-w-[90px] font-mono text-[0.8rem] text-primary">{wo.number}</span>
              <StatusChip status={wo.status} />
              <span className="grow truncate text-[0.85rem]">{wo.description ?? '—'}</span>
              <span className="min-w-[140px] text-[0.85rem] text-muted">
                {wo.technician?.name ?? 'Unassigned'}
              </span>
              <span className="min-w-[200px] text-right text-[0.85rem] text-muted">
                {wo.location?.name ?? '—'}
              </span>
            </div>
          ))}
          {recent.length === 0 && (
            <p className="px-5 py-6 text-[0.85rem] text-muted">
              No work orders yet — data appears after the first sync or seed.
            </p>
          )}
        </Card>
      </div>
    </div>
  )
}
