import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import ForgotPassword from "@/pages/ForgotPassword"

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* 👇 ESTA RUTA FALTABA */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </Router>
  )
}
