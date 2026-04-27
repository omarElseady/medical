import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { useAuth } from "../context/AuthContext";
import Input from "../components/ui/Input";
import toast from "react-hot-toast";

const Settings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const cleanName = user?.name?.replace(/^(dr\.|dr|د\.)\s+/i, "") || "Eleanor Vance";

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      email: user?.email || "vance@gmail.com",
      phone: user?.phone || "+0121020305011",
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setTimeout(() => {
      toast.success("Changes saved successfully!");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex bg-[#eef2f6] h-screen overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="p-8 lg:p-12 flex-1 overflow-y-auto custom-scrollbar">
          {/* Header */}
          <div className="flex justify-between items-start mb-10 w-full">
            <h1 className="text-3xl font-bold text-[#1c4d79]">Settings & Profile</h1>
            <div className="flex gap-3">
              <button className="bg-[#1e88e5] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-blue-600 transition">Edit info</button>
              <button className="bg-[#1e88e5] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-blue-600 transition">Add note</button>
            </div>
          </div>

          {/* Profile Section - تمدد ليأخذ المساحة كاملة */}
          <div className="flex items-center gap-10 mb-12 w-full bg-white/40 p-8 rounded-[2.5rem] border border-white/60 shadow-sm backdrop-blur-sm">
            <div className="relative">
              <div className="w-40 h-40 rounded-full border-2 border-blue-400 p-1 bg-white shadow-md overflow-hidden">
                <img 
                  src={user?.photo || "https://randomuser.me/api/portraits/men/32.jpg"} 
                  className="w-full h-full rounded-full object-cover" 
                  alt="Doctor"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <h2 className="text-4xl font-bold text-gray-800 tracking-tight">DR. {cleanName}</h2>
              <p className="text-gray-400 font-semibold text-xl capitalize">{user?.specialty || "Cardiologist"}</p>
              <div className="flex gap-6 mt-4">
                <p className="text-gray-500 text-sm font-medium italic">Email: {user?.email}</p>
                <p className="text-gray-500 text-sm font-medium italic">Phone: +0121020305011</p>
              </div>
            </div>
          </div>

          {/* Account Settings Card - Full Width */}
          <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-gray-100 w-full mb-10">
            <h3 className="text-3xl font-bold text-gray-800 mb-10 border-b pb-4">Account Settings</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-10">
              {/* تقسيم الفورم لعمودين عشان يملأ عرض الصفحة */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-8">
                
                {/* العمود الأول */}
                <div className="space-y-6">
                  <Input label="Email" {...register("email")} className="w-full" />
                  
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <Input label="Current Password" type="password" placeholder="Current Password" />
                    </div>
                    <button type="button" className="bg-[#1e88e5] text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md hover:bg-blue-600 transition whitespace-nowrap mb-0.5">
                      Change password
                    </button>
                  </div>
                </div>

                {/* العمود الثاني */}
                <div className="space-y-6">
                  <Input label="New password" type="password" placeholder="New password" />
                  <Input label="Contact Number" {...register("phone")} placeholder="Contact Number" />
                </div>

              </div>

              {/* Action Buttons - أزرار كبيرة تملأ العرض */}
              <div className="flex gap-6 pt-6 mt-10">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex-1 bg-[#4db6ac] text-white py-5 rounded-2xl font-bold text-2xl shadow-lg hover:bg-[#3fa59b] transition-all hover:-translate-y-1 active:translate-y-0 disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save changes"}
                </button>
                <button 
                  type="button" 
                  onClick={() => reset()}
                  className="w-48 bg-[#c2c9d1] text-gray-700 py-5 rounded-2xl font-bold text-2xl hover:bg-gray-400 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;