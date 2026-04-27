import { useState } from 'react'
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider} from "./context/AuthContext";
import './App.css'
import { Route, Routes,Navigate } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import "./api/mockBackend";
import { Toaster } from "react-hot-toast";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AuthProvider>
      {/* 🔥 2. وضع الـ Toaster هنا ليراقب التطبيق بالكامل */}
        <Toaster 
          position="top-center" 
          reverseOrder={false} 
          toastOptions={{
            duration: 3000, // مدة ظهور الإشعار (3 ثواني)
            style: {
              borderRadius: '10px',
              background: '#333',
              color: '#fff',
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </>
  )
}

export default App
