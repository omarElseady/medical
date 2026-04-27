// import React, { createContext, useContext, useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import api from "../api/axiosInstance";
// import toast from "react-hot-toast";


// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isInitializing, setIsInitializing] = useState(true); 
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const response = await api.get("/me"); // الباك إند بيرجع بيانات اليوزر لو الكوكيز سليمة
//         setUser(response.data.user);
//       } catch (error) {
//         setUser(null); // الكوكيز منتهية أو مش موجودة
//       } finally {
//         setIsInitializing(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   const login = (userData) => {
//     setUser(userData);
//     const from = location.state?.from?.pathname || "/dashboard";
//     navigate(from, { replace: true });
//   };

//   const logout = async () => {
//     try {
//       await api.post("/logout"); // بنقول للباك إند يمسح الكوكيز
//     } catch (error) {
//       console.error("Logout failed", error);
//     } finally {
//       setUser(null);
//       navigate("/login", { replace: true });
//       toast.success("Logged out safely 👋");
//     }
//   };

//   if (isInitializing) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#eef5f9]">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-[#1e73be]"></div>
//       </div>
//     );
//   }

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axiosInstance";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // 🔥 حالة التحميل عند فتح الموقع

  // 🛡️ دالة التأكد من الهوية عند تشغيل الموقع أو عمل Reload
  const checkAuthStatus = async () => {
    try {
      // نطلب بيانات اليوزر الحالية من السيرفر (بناءً على الكوكيز الموجودة)
      const response = await api.get("/me"); 
      setUser(response.data.user);
    } catch (error) {
      setUser(null); // لو الكوكيز منتهية أو مش موجودة
    } finally {
      setIsLoading(false); // خلصنا فحص، نفتح الموقع
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await api.post("/logout");
      setUser(null);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {/* ✋ لا تعرض أي شيء حتى ينتهي الفحص الأولي */}
      {!isLoading ? children : (
        <div className="h-screen flex items-center justify-center bg-[#f4f7fa]">
          <div className="animate-pulse text-blue-600 font-bold italic">Authenticating Doctor...</div>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);