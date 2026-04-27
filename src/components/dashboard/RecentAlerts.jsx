import React from "react";
import AlertItem from "./AlertItem";

const RecentAlerts = ({ alerts = [] }) => {
  return (
    <div className="w-full xl:w-80 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 flex flex-col self-start">
      <h3 className="text-[#1e73be] font-black text-xl mb-8 tracking-tight italic">
        Recent Alerts
      </h3>
      
      <div className="space-y-4">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <AlertItem key={alert.id} alert={alert} />
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-300 text-sm italic">All systems clear... ✅</p>
          </div>
        )}
      </div>

      {/* زر اختياري لمشاهدة الكل */}
      <button className="mt-8 text-gray-400 text-[10px] font-bold uppercase tracking-widest hover:text-red-500 transition-colors">
        View All Logs
      </button>
    </div>
  );
};

export default RecentAlerts;