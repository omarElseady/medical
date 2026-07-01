import React from "react";

const SidebarLink = ({ icon: Icon, name, isActive, onClick, isOpen, isDisabled }) => {
  return (
    <div
      onClick={isDisabled ? undefined : onClick} // لو معطل، نلغي الكليك تماماً من هنا كمان زيادة تأكيد
      className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 group 
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} 
        ${
          isActive 
            ? "bg-[#1e73be] text-white shadow-md" 
            : isDisabled
              ? "text-gray-400" // لو معطل، نديله لون رمادي بدون تأثيرات Hover
              : "text-gray-400 hover:bg-gray-50 hover:text-[#1e73be]"
        }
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