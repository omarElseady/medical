import { useState } from 'react'
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider, useAuth } from "./context/AuthContext"; // أضفنا useAuth هنا
import './App.css'
import { Route, Routes, Navigate, BrowserRouter } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import MedicineSchedule from "./pages/Medication";
import Settings from "./pages/Settings";
 import PatientDetails from "./pages/PatientDetails";
import { Toaster } from "react-hot-toast";
import MedicalHistory from "./pages/MedicalHistory";

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const { isLoading } = useAuth(); // سحبنا حالة التحميل هنا

  // إذا كان التطبيق لا يزال يتحقق من التوكن، اعرض شاشة التحميل فقط ولا تعرض أي Routes
  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#f4f7fa]">
        <div className="animate-pulse text-blue-600 font-black text-xl italic tracking-wide">
          Authenticating Doctor... 🩺
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/medical-history" element={<MedicalHistory />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/medicine-schedule" element={<ProtectedRoute><MedicineSchedule /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/patient-details" element={
    <ProtectedRoute>
      <PatientDetails />
    </ProtectedRoute>
  } />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;