import { useState } from 'react'
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider} from "./context/AuthContext";
import './App.css'
import { Route, Routes,Navigate } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import MedicineSchedule from "./pages/MedicineSchedule";
import Settings from "./pages/Settings";
import "./api/mockBackend";
import { Toaster } from "react-hot-toast";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <AuthProvider>
        {/* نظام الإشعارات (Toaster) */}
        <Toaster 
          position="top-center" 
          reverseOrder={false} 
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: '12px',
              background: '#1c4d79',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 'bold'
            },
          }}
        />

        <Routes>
          {/* 🔓 الروابط العامة */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* 🔒 الروابط المحمية (لا يمكن دخولها بدون تسجيل دخول) */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/medicine-schedule" 
            element={
              <ProtectedRoute>
                <MedicineSchedule />
              </ProtectedRoute>
            } 
          />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* 🔄 إعادة التوجيه التلقائي */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </>
  )
}

export default App
