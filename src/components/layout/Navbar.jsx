import React from "react";
import { Bell } from "lucide-react";
import SearchInput from "./SearchInput";
import UserProfile from "./UserProfile";

const Navbar = () => {
  return (
    <header className="h-20 bg-white border-b border-gray-50 flex items-center justify-between px-10 sticky top-0 z-40">
      {/* 1. عنوان الصفحة الحالي */}
      <h1 className="text-xl font-bold text-[#1c4d79] hidden md:block">Dashboard</h1>

      {/* 2. الجزء الأيمن (البحث + الإشعارات + البروفايل) */}
      <div className="flex items-center gap-6 ml-auto">
        <SearchInput />

        {/* أيقونة التنبيهات */}
        <div className="relative cursor-pointer p-2 hover:bg-gray-50 rounded-full transition group">
          <Bell className="text-gray-500 group-hover:text-blue-600" size={22} />
          <span className="absolute top-2 right-2 bg-red-500 w-2.5 h-2.5 rounded-full border-2 border-white animate-pulse"></span>
        </div>

        <UserProfile />
      </div>
    </header>
  );
};

export default Navbar;