// import React, { createContext, useContext, useState, useEffect } from "react";
// import api from "../api/axiosInstance";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // 🛡️ دالة التأكد من الهوية عند تشغيل الموقع أو عمل Reload
//   const checkAuthStatus = async () => {
//     try {
//       const response = await api.get("/me"); 
//       // قراءة الـ user حسب هيكلة رد إبراهيم
//       setUser(response.data.data.user);
//     } catch (error) {
//       setUser(null);
//     } finally {
//       setIsLoading(false); 
//     }
//   };

//   useEffect(() => {
//     checkAuthStatus();
//   }, []);

//   const login = (userData) => {
//     setUser(userData);
//   };

//   const logout = async () => {
//     try {
//       await api.post("/logout");
//       setUser(null);
//     } catch (err) {
//       console.error("Logout failed", err);
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, isLoading }}>
//       {!isLoading ? children : (
//         <div className="h-screen flex items-center justify-center bg-[#f4f7fa]">
//           <div className="animate-pulse text-blue-600 font-black text-xl italic tracking-wide">
//             Authenticating Doctor... 🩺
//           </div>
//         </div>
//       )}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axiosInstance";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 

  // 🔥 دالة التحقق وقت الـ Refresh
  useEffect(() => {
    const checkUserAuth = async () => {
      const token = localStorage.getItem("access_token");
      
      // لو مفيش توكن أصلاً، متتعبش نفسك وتكلم السيرفر
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        // هنسأل السيرفر بالتوكن اللي معانا عن بيانات الدكتور
        // (ملحوظة: تأكد من إبراهيم إن مسار /user ده شغال عنده في الـ API)
        const response = await api.get("/user"); 
        
        // بناءً على هيكل بيانات إبراهيم، الداتا ممكن تكون في response.data.data
        setUser(response.data.data || response.data); 
      } catch (error) {
        console.error("Token invalid or expired");
        localStorage.removeItem("access_token");
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkUserAuth();
  }, []);

  // 🔥 دالة تسجيل الدخول (اللي بتستقبل الداتا من صفحة اللوجين)
 // 🔥 هنستقبل التوكنز الاتنين ونحفظهم
  const login = (userData, accessToken, refreshToken) => {
    setUser(userData);
    localStorage.setItem("access_token", accessToken);
    if (refreshToken) {
      localStorage.setItem("refresh_token", refreshToken);
    }
  };

  const logout = async () => {
    const accessToken = localStorage.getItem('access_token');
    const refreshToken = localStorage.getItem('refresh_token');

    try {
      // 🔥 تنفيذ كود إبراهيم بالملي
      await api.post('/logout', {}, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-Refresh-Token': refreshToken, // عشان الميدل وير بتاع الريفرش
          'Accept': 'application/json'
        }
      });
      console.log('Logged out successfully on server');
    } catch (err) {
      console.error("Logout failed on server:", err);
    } finally {
      // 🧹 في كل الحالات (سواء السيرفر رد أو لا)، بنمسح الداتا من المتصفح وبنطرد اليوزر
      setUser(null);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);