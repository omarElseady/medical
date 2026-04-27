import React from "react";

const StatusCell = ({ status }) => {
  // قاموس الألوان والحالات بناءً على البيانات القادمة من الـ API
  const configs = {
    Critical: { color: "text-red-500", bg: "bg-red-50", dot: "bg-red-500" },
    Warning: { color: "text-amber-500", bg: "bg-amber-50", dot: "bg-amber-500" },
    Normal: { color: "text-emerald-500", bg: "bg-emerald-50", dot: "bg-emerald-500" },
  };

  const style = configs[status] || configs.Normal;

  return (
    <div className={`flex items-center gap-2 ${style.color} font-bold text-[11px] uppercase tracking-wider`}>
      <span className={`w-7 h-7 rounded-full ${style.bg} flex items-center justify-center shadow-sm`}>
        <div className={`w-2 h-2 rounded-full ${style.dot} animate-pulse`}></div>
      </span>
      {status}
    </div>
  );
};

export default StatusCell;
