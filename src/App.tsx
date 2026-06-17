import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { Layout } from './components/Layout'
import { Overview } from './pages/Overview'
import { WorkOrders } from './pages/WorkOrders'
import { Technicians } from './pages/Technicians'
import { Vehicles } from './pages/Vehicles'
import { LiveMap } from './pages/LiveMap'

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Overview />} />
            <Route path="/workorders" element={<WorkOrders />} />
            <Route path="/technicians" element={<Technicians />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/map" element={<LiveMap />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
