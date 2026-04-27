import React from "react";
import { BellRing } from "lucide-react";

const AlertItem = ({ alert }) => {
  return (
    <div className="flex gap-4 items-start group cursor-pointer hover:bg-red-50 p-2 rounded-xl transition-all duration-300">
      {/* أيقونة التنبيه مع تأثير النبض للمناطق الحرجة */}
      <div className="relative">
        <div className="p-2.5 bg-red-100 text-red-500 rounded-full group-hover:bg-red-500 group-hover:text-white transition-all">
          <BellRing size={18} />
        </div>
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 border-2 border-white rounded-full animate-ping"></span>
      </div>

      {/* تفاصيل التنبيه */}
      <div className="flex-1 border-b pb-4 border-gray-100 group-last:border-none">
        <h4 className="text-red-500 font-bold text-sm leading-tight">
          {alert.patientName} 
          <span className="text-gray-400 font-normal text-[10px] ml-2 uppercase tracking-tighter">
            {alert.device || "Sensor-U2"}
          </span>
        </h4>
        <p className="text-gray-400 text-[10px] mt-1 font-medium uppercase italic">
          {alert.time}
        </p>
      </div>
    </div>
  );
};

export default AlertItem;