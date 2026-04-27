import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // 🌐 غير ده برابط الباك إند لما يجهز
  withCredentials: true, // 🔥 السحر هنا: بيبعت الكوكيز أوتوماتيك
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // لو الخطأ 401 (غير مصرح) ومحاولناش نجدد قبل كده، والطلب مش رايح لصفحة اللوجين نفسها
    if (
      error.response?.status === 401 && 
      !originalRequest._retry &&
      originalRequest.url !== "/login" 
    ) {
      originalRequest._retry = true;

      try {
        // نطلب تجديد الكوكيز من الباك إند
        await axios.post(
          "http://localhost:5000/api/refresh-token", 
          {}, 
          { withCredentials: true }
        );

        // لو نجح، نعيد الطلب القديم
        return api(originalRequest);
      } catch (err) {
        // لو التجديد فشل (يعني اليوزر فعلاً مسجل خروج)
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;