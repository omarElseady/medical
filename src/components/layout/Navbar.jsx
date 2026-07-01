import React from "react";
import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import SearchInput from "./SearchInput";
import UserProfile from "./UserProfile";

// 🔥 1. ضفنا onSearch كـ Prop هنا
const Navbar = ({ onSearch }) => {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/dashboard": return "Dashboard";
      case "/patients": return "Patient Details";
      case "/alerts": return "Emergency Alerts";
      case "/medicine-schedule": return "Medicine Schedule";
      case "/settings": return "Settings & Profile";
      default: return "Dashboard";
    }
  };

  return (
    <header className="h-20 bg-white border-b border-gray-50 flex items-center justify-between px-10 sticky top-0 z-40 w-full">
  <h1 className="text-xl font-bold text-[#1c4d79] hidden md:block">
    {getPageTitle()}
  </h1>

  {/* 🔥 التعديل هنا: هنعرض الـ SearchInput فقط إذا لم نكن في صفحة الإعدادات */}
  {location.pathname !== "/settings" && location.pathname !== "/patient-details" && (
    <SearchInput onSearch={onSearch} />
  )}

  <div className="flex items-center gap-4">
    <div className="relative cursor-pointer p-2 hover:bg-gray-50 rounded-full transition group">
    </div>
    <UserProfile />
  </div>
</header>
  );
};

export default Navbar;