import React from "react";
import { Navigate, useLocation } from "react-router-dom"; // استوردنا useLocation لمعرفة المسار الحالي
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  const location = useLocation(); // لمعرفة الصفحة التي تحاول زيارتها

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#f4f7fa]">
        <div className="animate-pulse text-blue-600 font-black text-xl italic tracking-wide">
          Authenticating Doctor... 🩺
        </div>
      </div>
    );
  }

  // 🛡️ الاستثناء: إذا لم يكن هناك مستخدم، لكن الصفحة المطلوبة هي "/register"، اسمح بالمرور
  if (!user && location.pathname === "/register") {
    return children;
  }

  // 🔒 المنطق العادي: إذا لم يكن هناك مستخدم، اطرده لصفحة اللوجين
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;