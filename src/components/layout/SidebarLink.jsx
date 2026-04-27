import React from "react";

const SidebarLink = ({ icon: Icon, name, isActive, onClick, isOpen }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4 p-3.5 rounded-xl cursor-pointer transition-all duration-300 group 
        ${isActive ? "bg-[#1e73be] text-white shadow-md" : "text-gray-400 hover:bg-gray-50 hover:text-[#1e73be]"}
        ${!isOpen ? "justify-center px-0" : ""}`}
    >
      <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
      
      {isOpen && (
        <span className="text-sm font-bold tracking-wide animate-fadeIn">
          {name}
        </span>
      )}
    </div>
  );
};

export default SidebarLink;