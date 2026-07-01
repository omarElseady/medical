import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Navigate } from "react-router-dom"; 
import { Eye, EyeOff } from "lucide-react";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import logo from "../assets/logo.svg";
import bg from "../assets/bg.png";

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { login, user, isLoading } = useAuth();
  const navigate = useNavigate();

  if (isLoading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

const onSubmit = async (data) => {
    setLoading(true);
    try {
      // بنبعت بيانات التسجيل للباك إند
      const response = await api.post("/register/doctor", data);
      
      // 🔥 هنجيب اليوزر والتوكن من الرد (زي ما عملنا في اللوجين بالظبط)
      // (تأكد بس إن إبراهيم مبرمج الـ /register إنه يرجع الداتا والتوكن بنفس الشكل ده)
      const userData = response.data.data.user;
      const token = response.data.data.access_token; 
      
      // 🔥 نبعت اليوزر والتوكن لدالة login عشان تحفظه في الـ Local Storage
      login(userData, token); 
      
      toast.success(`Account created successfully! Welcome Dr. ${userData.name} 🎉`);
      navigate("/dashboard");

    } catch (err) {
      console.error("Registration failed", err);
      toast.error(err.response?.data?.message || "Registration failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-10"
      style={{ backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-2/3 max-w-[450px] z-10 border border-gray-50">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="logo" className="object-contain" />
        </div>

        <h1 className="text-3xl font-bold mb-8 text-center text-[#1c4d79] tracking-tight">Create Account</h1>

        <div className="space-y-5">
          <div className="relative">
            <Input type="text" placeholder="Full Name" className="rounded-xl border-gray-100 bg-gray-50/50" {...register("name", { required: "Name is required" })} />
            {errors.name && <p className="text-red-500 text-[12px] font-bold mt-1 ml-2 uppercase">{errors.name.message}</p>}
          </div>

          <div className="relative">
            <Input type="email" placeholder="Email Address" className="rounded-xl border-gray-100 bg-gray-50/50" {...register("email", { required: "Email is required" })} />
            {errors.email && <p className="text-red-500 text-[12px] font-bold mt-1 ml-2 uppercase">{errors.email.message}</p>}
          </div>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              icon={showPassword ? EyeOff : Eye}
              onIconClick={() => setShowPassword(!showPassword)}
              className="rounded-xl border-gray-100 bg-gray-50/50"
              {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 chars" } })}
            />
            {errors.password && <p className="text-red-500 text-[12px] font-bold mt-1 ml-2 uppercase">{errors.password.message}</p>}
          </div>

          <div className="relative mb-6">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              icon={showConfirmPassword ? EyeOff : Eye}
              onIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="rounded-xl border-gray-100 bg-gray-50/50"
              {...register("confirmPassword", { 
                required: "Please confirm password",
                validate: val => val === watch('password') || "Passwords do not match"
              })}
            />
            {errors.confirmPassword && <p className="text-red-500 text-[12px] font-bold mt-1 ml-2 uppercase">{errors.confirmPassword.message}</p>}
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <button type="submit" disabled={loading} className="w-48 bg-[#1e73be] text-white py-4 rounded-full text-xl font-bold tracking-widest hover:bg-[#155a96] transition-all shadow-lg hover:shadow-blue-200 disabled:opacity-70 active:scale-95">
            {loading ? "loading.." : "REGISTER"}
          </button>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500 font-medium">
            Already have an account? <span onClick={() => navigate("/login")} className="text-[#3498db] font-bold cursor-pointer hover:underline">Login here</span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;