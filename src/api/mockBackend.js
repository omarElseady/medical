import MockAdapter from "axios-mock-adapter";
import api from "./axiosInstance";

const mock = new MockAdapter(api, { delayResponse: 1000 });

// متغير وهمي عشان نفتكر اليوزر مسجل دخول ولا لأ
let isLoggedIn = false;

mock.onPost("/register").reply((config) => {
  const { name, email, specialty } = JSON.parse(config.data);
  isLoggedIn = true;
  return [200, { 
    user: { id: Date.now(), name, email, specialty, role: "doctor" } 
  }];
});


// 1. مسار تسجيل الدخول المدمج (صححنا الغلطة هنا 😎)
mock.onPost("/login").reply((config) => {
  const { email, password } = JSON.parse(config.data);

  // هنا بنشيك على الايميل والباسورد بجد
  if (email === "admin@test.com" && password === "123456") {
    isLoggedIn = true; // كده عملنا الكوكي الوهمي
    return [
      200, 
      { user: { id: 1, name: "Dr. omar", email: "admin@test.com", role: "admin" } }
    ];
  }
  
  // لو أي باسورد تاني، اطرده!
  return [401, { message: "Invalid credentials" }];
});
mock.onGet("/medicine-schedule").reply(200, Array(10).fill({
  name: "Medication A",
  dosage: "500mg, Twice Daily",
  time: "8:00 AM, 8:00 PM",
  patientName: "Patient 1",
  notes: "Take with food"
}));

// 2. مسار التحقق من الجلسة (/me)
mock.onGet("/me").reply(() => {
  if (isLoggedIn) {
    return [200, { user: { id: 1, name: "Dr. Ahmed", email: "admin@test.com" } }];
  }
  return [401, { message: "Unauthorized" }];
});
mock.onGet("/me").reply(() => {
  // بنشوف حالة الـ isLoggedIn اللي متعرفة فوق في الموك
  if (isLoggedIn) {
    return [200, { 
      user: { 
        id: 1, 
        name: "Dr. Ahmed Maher", 
        role: "doctor", 
        specialty: "Cardiologist",
        photo: "https://randomuser.me/api/portraits/men/32.jpg" 
      } 
    }];
  } else {
    return [401, { message: "Not authenticated" }];
  }
});

// 3. مسار تسجيل الخروج
mock.onPost("/logout").reply(() => {
  isLoggedIn = false; // مسحنا الكوكي
  return [200, { message: "Logged out successfully" }];
});

// 4. مسار تجديد التوكن
mock.onPost("/refresh-token").reply(() => {
  isLoggedIn = true;
  return [200, { message: "Token refreshed" }];
});
mock.onPost("/medicine").reply(200, { message: "Created" });
mock.onPut(/\/medicine\/\d+/).reply(200, { message: "Updated" });
mock.onDelete(/\/medicine\/\d+/).reply(200, { message: "Deleted" });
console.log("🚀 Mock Backend is Running Perfectly now!");

export default mock;