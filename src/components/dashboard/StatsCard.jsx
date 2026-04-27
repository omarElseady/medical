import React from "react";

const StatsCard = ({ title, value, bgColor }) => {
  return (
    <div 
      className={`flex-1 min-w-[220 px] ${bgColor} p-8 rounded-[2.5rem] shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-xl flex flex-col items-center justify-center text-white`}
    >
      {/* القيمة الرقمية */}
      <h2 className="text-5xl font-black mb-2 tracking-tight">
        {value?.toLocaleString() || "0"}
      </h2>
      {/* العنوان */}
      <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-90 text-center">
        {title}
      </p>
    </div>
  );
};

export default StatsCard;