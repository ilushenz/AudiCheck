import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import App from './pages/App'
import Auditoriums from './pages/Auditoriums'
import Volunteer from './pages/Volunteer'

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app" element={<App />} />
      <Route path="/auditoriums" element={<Auditoriums />} />
      <Route path="/volunteer" element={<Volunteer />} />
    </Routes>
  )
}
