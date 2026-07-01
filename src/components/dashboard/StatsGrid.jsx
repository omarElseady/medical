import React from "react";
import StatsCard from "./StatsCard";

const StatsGrid = ({ stats }) => {
  // 🔥 ضفنا "apiKey" عشان نربط الكارت بالقيمة اللي جاية من الباك إند بالملي مهما اختلف الترتيب
  const cardConfigs = [
    { label: "Total Patient", bgColor: "bg-[#2d87d1]", apiKey: "total_patients" },
    { label: "Active Alerts", bgColor: "bg-[#48d1cc]", apiKey: "active_alerts" },
    { label: "Stable Cases", bgColor: "bg-[#5eead4]", apiKey: "stable_cases" },
    { label: "Patient on watch", bgColor: "bg-[#f59e0b]", apiKey: "patient_on_watch" },
  ];

  return (
    <section className="mb-10">
      <h3 className="text-xl font-bold text-[#1c4d79] mb-6 px-2 italic">Health Summary</h3>
      <div className="flex flex-wrap gap-6">
        {cardConfigs.map((config) => (
          <StatsCard
            key={config.label}
            title={config.label}
            // 🔥 هنا بنسحب القيمة بالاسم مش بالترتيب، أأمن بكتير!
            value={stats ? stats[config.apiKey] : 0} 
            bgColor={config.bgColor}
          />
        ))}
      </div>
    </section>
  );
};

export default StatsGrid;