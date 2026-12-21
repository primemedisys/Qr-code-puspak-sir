import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import QRCodePage from './pages/QRCodePage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/qr" element={<QRCodePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
