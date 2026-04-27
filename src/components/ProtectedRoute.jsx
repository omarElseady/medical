// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import toast from "react-hot-toast";

// const ProtectedRoute = ({ children, allowedRoles }) => {
//   const { user } = useAuth();
//   const location = useLocation();

//   if (!user) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // 🔥 التأكد من صلاحية الدكتور (مثلاً: لو الصفحة للأدمن والدكتور يوزر عادي)
//   if (allowedRoles && !allowedRoles.includes(user.role)) {
//     toast.error("غير مسموح لك بالدخول لهذه الصفحة ✋");
//     return <Navigate to="/dashboard" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  // لو لسه بنعمل Check على الكوكيز، ما تعملش Redirect
  if (isLoading) return null;

  if (!user) {
    // لو خلصنا تحميل وطلع فعلاً مفيش يوزر، وديه للوجين
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;