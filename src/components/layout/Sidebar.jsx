import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, BellRing, ClipboardList, Settings, Activity, ChevronLeft, Menu } from "lucide-react";
import SidebarLink from "./SidebarLink";
import logo from "../../assets/logo.svg";


const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Patient Details", icon: Users, path: "/patients" },
    { name: "Alerts", icon: BellRing, path: "/alerts" },
    { name: "Medicine schedule", icon: ClipboardList, path: "/medicine-schedule" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <aside className={`bg-white h-screen border-r border-gray-100 flex flex-col p-4 sticky top-0 transition-all duration-300 ${isOpen ? "w-72" : "w-20"}`}>
      
      {/* زر الـ Toggle */}
      <div className="flex justify-end mb-4">
        <button onClick={() => setIsOpen(!isOpen)} className="p-1.5 rounded-lg bg-gray-50 text-gray-400 hover:text-blue-600 transition">
          {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* اللوجو الطبي */}
      <div className="flex flex-col items-center mb-10">
  
  <div
    className={`rounded-full  flex items-center justify-center relative overflow-hidden transition-all ${
      isOpen ? "w-30 h-30" : "w-12 h-12"
    }`}
  >
    <img
      src={logo}
      alt="logo"
      className="w-full h-full object-contain"
    />
  </div>

  {isOpen && (
    <h2 className="mt-4 text-[#1c4d79] font-bold tracking-tighter text-xl">
      MEDICINE
    </h2>
  )}

</div>

      {/* رسم الروابط باستخدام الـ Loop و الـ Props */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <SidebarLink
            key={item.name}
            {...item} // بتبعت الاسم والأيقونة والمسار كـ props
            isOpen={isOpen}
            isActive={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;