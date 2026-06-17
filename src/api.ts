const BASE = import.meta.env.VITE_API_URL ?? ''

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`${path} failed: ${res.status}`)
  return res.json() as Promise<T>
}

export interface Summary {
  activeWorkOrders: number
  activeVehicles: number
  activeTechnicians: number
  completedToday: number
  lastSyncAt: string | null
}

export interface WorkOrder {
  id: number
  number: string
  status: string
  priority: string | null
  description: string | null
  scheduledAt: string | null
  completedAt: string | null
  technician: { id: number; name: string; phone: string | null } | null
  vehicle: { id: number; name: string } | null
  location: {
    id: number
    name: string
    address: string
    latitude: number | null
    longitude: number | null
  } | null
}

export interface Technician {
  id: number
  name: string
  email: string | null
  phone: string | null
  status: string
  driver: { id: number; name: string } | null
  vehicle: {
    id: number
    name: string
    status: string
    latitude: number | null
    longitude: number | null
    lastGpsAt: string | null
  } | null
  openWorkOrders: number
}

export interface Vehicle {
  id: number
  name: string
  vin: string | null
  licensePlate: string | null
  make: string | null
  model: string | null
  status: string
  driver: { id: number; name: string } | null
  technician: { id: number; name: string } | null
  latitude: number | null
  longitude: number | null
  speedMph: number | null
  heading: number | null
  lastGpsAt: string | null
}

export interface MapData {
  vehicles: {
    id: number
    name: string
    status: string
    latitude: number
    longitude: number
    speedMph: number | null
    heading: number | null
    lastGpsAt: string | null
    driver: string | null
    technician: string | null
  }[]
  workOrders: {
    id: number
    number: string
    status: string
    technician: string | null
    locationName: string
    latitude: number
    longitude: number
  }[]
}

export const api = {
  summary: () => get<Summary>('/api/dashboard/summary'),
  workOrders: () => get<WorkOrder[]>('/api/workorders'),
  technicians: () => get<Technician[]>('/api/workers'),
  vehicles: () => get<Vehicle[]>('/api/vehicles'),
  map: () => get<MapData>('/api/map'),
}

