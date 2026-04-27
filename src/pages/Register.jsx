import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom"; // 1️⃣ استيراد useNavigate
import { Activity, Eye, EyeOff } from "lucide-react";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import logo from "../assets/logo.svg";
import bg from "../assets/bg.png";

const specialties = ["Cardiology", "Dermatology", "Neurology", "Pediatrics", "Surgery", "General Medicine"];

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate(); // 2️⃣ تعريف الـ hook

  const password = watch("password");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const { confirmPassword, ...registerData } = data;
      const finalData = { ...registerData, role: "doctor" };

      const response = await api.post("/register", finalData);
      const userData = response.data.user;

      toast.success("Welcome to the medical team! 🩺");
      
      // 3️⃣ حفظ بيانات اليوزر في الـ Context
      login(userData); 

      // 4️⃣ التوجيه الفوري للداشبورد
      navigate("/dashboard");

    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eef5f9] py-12 px-4 relative overflow-hidden "  style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
      
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-2/3 max-w-[500 px] z-10 border border-gray-50"
      >
        <div className="flex justify-center mb-6">
         
          <img src={logo} alt="logo" className="object-contain" />
        </div>

        <h1 className="text-3xl font-bold mb-8 text-center text-[#1c4d79] tracking-tight ">
          Welcome
        </h1>

        <div className="space-y-4">
          <Input label="Full Name" type="text" placeholder="Dr. Name" {...register("name", { required: "Name is required" })} />
          {errors.name && <p className="text-red-500 text-[12px] font-bold mt-[-15 px] ml-2 ">{errors.name.message}</p>}

          <Input label="Email Address" type="email" placeholder="doctor@clinic.com" {...register("email", { required: "Email is required" })} />
          {errors.email && <p className="text-red-500 text-[12px] font-bold mt-[-15 px] ml-2 ">{errors.email.message}</p>}

          <Input label="Specialty" type="select" options={specialties} {...register("specialty", { required: "Specialty is required" })} />
          {errors.specialty && <p className="text-red-500 text-[12px] font-bold mt-[-15 px] ml-2 ">{errors.specialty.message}</p>}

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            icon={showPassword ? EyeOff : Eye}
            onIconClick={() => setShowPassword(!showPassword)}
            {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
          />
          {errors.password && <p className="text-red-500 text-[12px] font-bold mt-[-15 px] ml-2 ">{errors.password.message}</p>}

          <Input label="Confirm Password" type="password" placeholder="••••••••" {...register("confirmPassword", { 
            required: "Please confirm password",
            validate: value => value === password || "Passwords don't match"
          })} />
          {errors.confirmPassword && <p className="text-red-500 text-[12px] font-bold mt-[-15 px] ml-2 ">{errors.confirmPassword.message}</p>}
          
        </div>
        <div className="flex justify-center">

        <button 
          type="submit" 
          disabled={loading} 
          className="w-96 bg-[#1e73be] text-white py-4 rounded-full  text-2xl tracking-[0.1 em] hover:bg-[#155a96] transition-all shadow-lg hover:shadow-blue-200 disabled:opacity-70 active:scale-95"
        >
          {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
        </button>
        </div>

        <p className="text-center mt-8 text-xs text-gray-400 font-bold uppercase tracking-wider">
          Already have an account? <Link to="/login" className="text-blue-500 hover:text-blue-700 ml-1 underline">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;