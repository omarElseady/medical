import React, { useState, useEffect } from "react"; // 👈 التعديل الأول: استيراد useEffect
import { useForm } from "react-hook-form";
import { useNavigate, Navigate } from "react-router-dom"; 
import { Eye, EyeOff } from "lucide-react";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import logo from "../assets/logo.svg";
import bg from "../assets/bg.png";
import { Link } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { login, user, isLoading } = useAuth(); 
  const navigate = useNavigate();

  // 🔥 التعديل الثاني: جلب التصريح الأمني في الخلفية أول ما صفحة اللوجين تفتح
  // useEffect(() => {
  //   const fetchCsrf = async () => {
  //     try {
  //       // استخدمنا المسار النسبي عشان ياخد الـ 127.0.0.1 من ملف axiosInstance
  //       await api.get("/sanctum/csrf-cookie"); 
  //     } catch (err) {
  //       console.warn("CSRF pre-fetch skipped", err);
  //     }
  //   };
  //   fetchCsrf();
  // }, []);

  // // ✋ لو السياق لسه بيحمل، متعملش حاجة
  // if (isLoading) return null;

  // // 🏎️ لو اليوزر موجود أصلاً، انقله للداشبورد فوراً قبل رسم الفورم
  // if (user) {
  //   return <Navigate to="/dashboard" replace />;
  // }

 const onSubmit = async (data) => {
    setLoading(true);
    try {
      // شلنا سطر الـ csrf-cookie خالص، مبقاش ليه لزمة مع الـ Tokens
      const response = await api.post("/login", data);
      
      // بناءً على الصورة اللي إنت بعتها، ده مسار الداتا الصح:
      const userData = response.data.data.user;
      const token = response.data.data.access_token; // 👈 التوكن أهو
      
      login(userData, token); // 👈 بنبعت اليوزر والتوكن للـ Context
      
      toast.success(`Welcome back, ${userData.name}! 🎉`);
      navigate("/dashboard");

    } catch (err) {
      console.error("Login failed", err);
      toast.error(err.response?.data?.message || "Invalid Email or Password ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >      
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-2/3 max-w-[450px] z-10 border border-gray-50"
      >
        <div className="flex justify-center mb-6">
          <img src={logo} alt="logo" className="object-contain" />
        </div>

        <h1 className="text-3xl font-bold mb-10 text-center text-[#1c4d79] tracking-tight">Welcome</h1>

        <div className="space-y-6">
          <div className="relative">
            <Input
              type="email"
              placeholder="Enter Email Address"
              className="rounded-xl border-gray-100 bg-gray-50/50"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-[12px] font-bold mt-1 ml-2 uppercase ">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              icon={showPassword ? EyeOff : Eye}
              onIconClick={() => setShowPassword(!showPassword)}
              className="rounded-xl border-gray-100 bg-gray-50/50"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-[12px] font-bold mt-1 ml-2 uppercase ">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end mt-4 mb-10">
          <Link to="/register" className="text-xs text-[#3498db] hover:text-[#1e73be] font-black uppercase tracking-wider transition-colors">
            Don't have an account?
          </Link>
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            disabled={loading}
            className="w-48 bg-[#1e73be] text-white py-4 rounded-full text-2xl tracking-[0.1em] hover:bg-[#155a96] transition-all shadow-lg hover:shadow-blue-200 disabled:opacity-70 active:scale-95"
          >
            {loading ? "loading.." : "LOGIN"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;