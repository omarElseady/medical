import React from "react";
import { useAuth } from "../../context/AuthContext";

const UserProfile = () => {
  const { user } = useAuth();

  return (
    <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
      <div className="text-right hidden sm:block">
        <p className="text-sm font-bold text-gray-800">{user?.name || "Dr. Guest"}</p>
        <p className="text-[10px] text-blue-500 font-bold uppercase tracking-tight">
          {user?.specialty || "Medical Staff"}
        </p>
      </div>
      <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 overflow-hidden shadow-sm">
        <img 
          src="https://randomuser.me/api/portraits/men/32.jpg" 
          alt="Doctor" 
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default UserProfile;