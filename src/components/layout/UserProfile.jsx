import React from "react";
import { useAuth } from "../../context/AuthContext";

const UserProfile = () => {
  const { user } = useAuth();

  const cleanName = user?.name?.replace(/^(dr\.|dr|د\.)\s+/i, "") || "Doctor";

  return (
    <div className="flex items-center gap-3 pl-6 border-l border-gray-100 text-left">
      <div className="text-right hidden sm:block">
        <p className="text-sm font-bold text-gray-800">{user?.name || "Dr. Guest"}</p>
      </div>
      
      <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 overflow-hidden shadow-sm transition-transform hover:scale-105 duration-200">
        <img 
          src={user?.photo || `https://ui-avatars.com/api/?name=${cleanName}&background=1e73be&color=fff&bold=true`} 
          alt="Doctor" 
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default UserProfile;