import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  BellRing, 
  ClipboardList, 
  Settings, 
  ChevronLeft, 
  Menu, 
  LogOut,
  Activity // 🔥 ضفنا أيقونة السجل المرضي
} from "lucide-react"; 
import SidebarLink from "./SidebarLink";
import { useAuth } from "../../context/AuthContext"; 
import logo from "../../assets/logo.svg";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth(); 

  // 🔥 سحب بيانات المريض من الـ URL State لو موجود
  const patient = location.state?.patient;

  // 🔥 ضفنا requiresPatient لكل عنصر، وضيفنا Medical History
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard", requiresPatient: false },
    { name: "Patient Details", icon: Users, path: "/patient-details", requiresPatient: true },
    // { name: "Alerts", icon: BellRing, path: "/alerts", requiresPatient: false },
    { name: "Medicine schedule", icon: ClipboardList, path: "/medicine-schedule", requiresPatient: true },
    { name: "Medical history", icon: Activity, path: "/medical-history", requiresPatient: true },
    { name: "Settings", icon: Settings, path: "/settings", requiresPatient: false },
  ];

  const handleLogout = async () => {
    await logout(); 
    navigate("/login"); 
  };

  return (
    <aside className={`bg-white h-screen border-r border-gray-100 flex flex-col p-4 sticky top-0 transition-all duration-300 ${isOpen ? "w-72" : "w-20"}`}>
      
      <div className="flex justify-end mb-4">
        <button onClick={() => setIsOpen(!isOpen)} className="p-1.5 rounded-lg bg-gray-50 text-gray-400 hover:text-blue-600 transition">
          {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="flex flex-col items-center mb-10">
        <div className={`rounded-full flex items-center justify-center relative overflow-hidden transition-all ${isOpen ? "w-30 h-30" : "w-12 h-12"}`}>
          <img src={logo} alt="logo" className="w-full h-full object-contain" />
        </div>
        {isOpen && (
          <h2 className="mt-4 text-[#1c4d79] font-bold tracking-tighter text-xl">MEDICINE</h2>
        )}
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {menuItems.map((item) => {
          // 🔥 تحديد هل العنصر ده المفروض يكون معطل ولا لأ
          const isDisabled = item.requiresPatient && !patient;

          return (
            <SidebarLink
              key={item.name}
              {...item}
              isOpen={isOpen}
              isActive={location.pathname === item.path}
              isDisabled={isDisabled} // 💡 بنبعت الـ prop ده عشان لو حابب تغير لونه في SidebarLink
              onClick={() => {
                if (isDisabled) return; // لو معطل، ميفتحش الصفحة أصلاً
                
                // 🔥 لو شغال، يفتح الصفحة ويبعت معاها بيانات المريض
                navigate(item.path, { state: { patient } });
              }}
            />
          );
        })}
      </nav>

      <div className="border-t border-gray-50 pt-4">
        <button  type="button"
          onClick={handleLogout}
          className={`flex items-center gap-4 p-3 rounded-xl w-full text-red-500 font-bold hover:bg-red-50/50 transition-all active:scale-95 ${isOpen ? "justify-start px-4" : "justify-center"}`}
        >
          <LogOut size={22} className="shrink-0" />
          {isOpen && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;