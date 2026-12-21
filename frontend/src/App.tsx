import { Route, Routes } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RegisterDonePage } from './pages/RegisterDonePage'
import { RegisterPage } from './pages/RegisterPage'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/register/done" element={<RegisterDonePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
