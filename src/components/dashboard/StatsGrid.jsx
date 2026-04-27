import React from "react";
import StatsCard from "./StatsCard";

const StatsGrid = ({ stats }) => {
  // تعريف الألوان لكل كارت بناءً على الصورة اللي بعتها
  const cardConfigs = [
    { label: "Total Patient", bgColor: "bg-[#2d87d1]" },
    { label: "Active Alerts", bgColor: "bg-[#48d1cc]" },
    { label: "Stable Cases", bgColor: "bg-[#5eead4]" },
    { label: "Patient on watch", bgColor: "bg-[#f59e0b]" },
  ];

  return (
    <section className="mb-10">
      <h3 className="text-xl font-bold text-[#1c4d79] mb-6 px-2 italic">Health Summary</h3>
      <div className="flex flex-wrap gap-6">
        {cardConfigs.map((config, index) => (
          <StatsCard
            key={config.label}
            title={config.label}
            value={stats ? stats[Object.keys(stats)[index]] : 0}
            bgColor={config.bgColor}
          />
        ))}
      </div>
    </section>
  );
};

export default StatsGrid;