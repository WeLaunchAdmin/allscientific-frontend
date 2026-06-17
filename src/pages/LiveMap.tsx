import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import { api } from '../api'
import { usePolling } from '../hooks/usePolling'
import { useTheme } from '../components/ThemeProvider'
import { StatusChip } from '../components/StatusChip'
import { Card } from '@/components/ui/card'

// Marker colors per theme: ring border matches the page background so
// markers read as punched-out dots on both basemaps.
const PALETTE = {
  dark: { ring: '#0d1117', moving: '#ffb224', stopped: '#94a8c0', wo: '#3fb6ff' },
  light: { ring: '#f4f6f9', moving: '#c77a00', stopped: '#5b6b80', wo: '#0b79d0' },
}

const vehicleIcon = (moving: boolean, theme: 'light' | 'dark') => {
  const p = PALETTE[theme]
  const color = moving ? p.moving : p.stopped
  return L.divIcon({
    className: '',
    html: `<div style="
      width:16px;height:16px;border-radius:50%;
      background:${color};
      border:2px solid ${p.ring};
      box-shadow:0 0 0 2px ${color}66;
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  })
}

const workOrderIcon = (theme: 'light' | 'dark') => {
  const p = PALETTE[theme]
  return L.divIcon({
    className: '',
    html: `<div style="
      width:14px;height:14px;transform:rotate(45deg);
      background:${p.wo};border:2px solid ${p.ring};
      box-shadow:0 0 0 2px ${p.wo}66;
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  })
}

const DEFAULT_CENTER: [number, number] = [41.8781, -87.6298]

export function LiveMap() {
  // Tighter polling on the map page — GPS is the freshest data we have.
  const { data } = usePolling(api.map, 15_000)
  const { theme } = useTheme()

  const vehicles = data?.vehicles ?? []
  const workOrders = data?.workOrders ?? []
  const center: [number, number] =
    vehicles.length > 0 ? [vehicles[0].latitude, vehicles[0].longitude] : DEFAULT_CENTER

  return (
    <div className="relative h-full grow">
      <MapContainer center={center} zoom={11} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          key={theme}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={`https://{s}.basemaps.cartocdn.com/${theme === 'dark' ? 'dark_all' : 'light_all'}/{z}/{x}/{y}{r}.png`}
        />
        {vehicles.map((v) => (
          <Marker
            key={`v-${v.id}`}
            position={[v.latitude, v.longitude]}
            icon={vehicleIcon((v.speedMph ?? 0) > 0, theme)}
          >
            <Popup>
              <strong>{v.name}</strong>
              <br />
              Driver: {v.driver ?? '—'}
              <br />
              Technician: {v.technician ?? '—'}
              <br />
              Speed: {v.speedMph != null ? `${Math.round(v.speedMph)} mph` : '—'}
              <br />
              Updated: {v.lastGpsAt ? new Date(v.lastGpsAt).toLocaleTimeString() : '—'}
            </Popup>
          </Marker>
        ))}
        {workOrders.map((wo) => (
          <Marker key={`wo-${wo.id}`} position={[wo.latitude, wo.longitude]} icon={workOrderIcon(theme)}>
            <Popup>
              <strong>{wo.number}</strong> — {wo.status.replace(/_/g, ' ')}
              <br />
              {wo.locationName}
              <br />
              Technician: {wo.technician ?? 'Unassigned'}
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <Card className="absolute top-4 left-4 z-1000 bg-background/92 px-4 py-3">
        <p className="font-mono text-[0.65rem] tracking-[0.18em] text-muted">LIVE MAP</p>
        <div className="mt-2 flex flex-col gap-1.5 text-xs">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            Vehicle (moving)
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-muted" />
            Vehicle (stopped)
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rotate-45 bg-info" />
            Open work order
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-border pt-2">
          <StatusChip status="ACTIVE" />
          <span className="font-mono text-xs text-muted">
            {vehicles.length} VEH · {workOrders.length} WO
          </span>
        </div>
      </Card>
    </div>
  )
}
