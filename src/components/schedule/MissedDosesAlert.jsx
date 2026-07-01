import React from "react";
import { Clock } from "lucide-react";

const MissedDosesAlert = ({ count }) => {
  return (
    <div className="bg-[#fcdab2] flex items-center gap-3 px-6 py-3 rounded-2xl shadow-sm border border-[#f59e0b]/10">
      <div className="bg-[#ef4444] p-1.5 rounded-full text-white shadow-md">
        <Clock size={20} fill="currentColor" strokeWidth={0} />
      </div>
      <span className="text-[#1c4d79] font-black text-lg tracking-tight">
        {count} patients with missed doses
      </span>
    </div>
  );
};

export default MissedDosesAlert;