import React, { useState, useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import api from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext"; // 🔥 المصدر الحقيقي للداتا
import { Loader2 } from "lucide-react";

const Settings = () => {
  const { user, login } = useAuth(); // بنسحب الـ user والـ login عشان نحدث الـ Context بعد الحفظ
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    personalPhone: "",
    workPhone: "",
    specialty: "CARDIOLOGIST" 
  });

  const [isSaving, setIsSaving] = useState(false);

  // 🔥 ربط البيانات بـ الـ user اللي جاي من الـ AuthContext
  useEffect(() => {
    if (user) {
      let personal = "";
      let work = "";

      if (user.phones && Array.isArray(user.phones)) {
        user.phones.forEach(p => {
          if (p.type === "personal") personal = p.phone_number;
          if (p.type === "work") work = p.phone_number;
        });
      }

      setProfileData({
        name: user.name || "",
        email: user.email || "",
        personalPhone: personal,
        workPhone: work,
        specialty: user.specialty || "CARDIOLOGIST" 
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async () => {
    try {
      setIsSaving(true);
      
      const payload = {
        name: profileData.name,
        email: profileData.email,
        phones: [
          { phone_number: profileData.personalPhone, type: "personal" },
          { phone_number: profileData.workPhone, type: "work" }
        ].filter(p => p.phone_number && p.phone_number.trim() !== "")
      };

      const res = await api.put("/profile", payload);
      
      // 🔥 تحديث الـ Context فوراً عشان الـ Navbar والـ Header يتحدثوا
      if (res.data.data) {
        login(res.data.data); 
      }

      alert("Profile updated successfully! ✅");
      
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex bg-[#f4f7fa] h-screen overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="p-10 flex-1 overflow-y-auto">
          
          {/* هيدر البروفايل */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 flex items-center gap-8 mb-8 relative overflow-hidden">
            <div className="w-28 h-28 rounded-full bg-[#1e73be] flex items-center justify-center text-white text-4xl font-black shadow-lg border-4 border-blue-50 z-10 shrink-0">
              {profileData.name ? profileData.name.substring(0, 2).toUpperCase() : "DR"}
            </div>
            
            <div className="z-10">
              <h2 className="text-3xl font-black text-[#1c4d79] uppercase">{profileData.name}</h2>
              
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-gray-500">
                <p><strong className="text-gray-400 font-bold italic">Email:</strong> {profileData.email}</p>
                {profileData.workPhone && <p><strong className="text-gray-400 font-bold italic">Work:</strong> {profileData.workPhone}</p>}
              </div>
            </div>
          </div>

          {/* الفورم */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden">
            <div className="p-8 border-b border-gray-100">
              <h3 className="text-2xl font-black text-[#1c4d79]">Account Settings</h3>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input type="text" name="name" value={profileData.name} onChange={handleInputChange} className="w-full bg-[#f4f7fa] border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-[#1e73be] text-sm font-medium text-gray-800" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input type="email" name="email" value={profileData.email} onChange={handleInputChange} className="w-full bg-[#f4f7fa] border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-[#1e73be] text-sm font-medium text-gray-800" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Personal Number</label>
                  <input type="text" name="personalPhone" value={profileData.personalPhone} onChange={handleInputChange} className="w-full bg-[#f4f7fa] border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-[#1e73be] text-sm font-medium text-gray-800" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Work Number (Optional)</label>
                  <input type="text" name="workPhone" value={profileData.workPhone} onChange={handleInputChange} className="w-full bg-[#f4f7fa] border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-[#1e73be] text-sm font-medium text-gray-800" />
                </div>
              </div>
            </div>

            <div className="bg-[#f4f7fa] p-6 flex justify-end gap-4 border-t border-gray-100">
              <button onClick={() => window.location.reload()} className="px-8 py-3 rounded-xl text-sm font-bold text-gray-500">Cancel</button>
              <button onClick={handleSaveChanges} disabled={isSaving} className="bg-[#10b981] text-white px-10 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
                {isSaving ? <Loader2 className="animate-spin" /> : "Save changes"}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;