import axios from "axios";

const api = axios.create({
  baseURL: "http://72.61.180.135:8000/api", // 🌐 بورت سيرفر إبراهيم
  withCredentials: false, // 🔥 السحر هنا: بيبعت ويستقبل الكوكيز أوتوماتيك
});

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     // لو الخطأ 401 (غير مصرح) ومحاولناش نجدد قبل كده، والطلب مش رايح لصفحة اللوجين نفسها
//     if (
//       error.response?.status === 401 && 
//       !originalRequest._retry &&
//       !originalRequest.url.includes("login") 
//     ) {
//       originalRequest._retry = true;

//       try {
//         // نطلب تجديد الكوكيز من الباك إند
//         await axios.post(
//           "http://localhost:8000/api/refresh", 
//           {}, 
//           { withCredentials: true }
//         );

//         // لو نجح، نعيد الطلب القديم
//         return api(originalRequest);
//       } catch (err) {
//         // لو التجديد فشل بنرفض الطلب، والـ ProtectedRoute هيتولى طرد اليوزر لـ /login بنعومة
//         return Promise.reject(err);
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// داخل axiosInstance.js


// 🔥 Interceptor عشان يضيف الـ Token أوتوماتيك لأي ريكويست
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    const refreshToken = localStorage.getItem("refresh_token");
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // 🔥 إرسال الريفرش توكن دايماً عشان السيرفر يجدد الجلسة لو لزم الأمر
    if (refreshToken) {
      config.headers['X-Refresh-Token'] = refreshToken;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;