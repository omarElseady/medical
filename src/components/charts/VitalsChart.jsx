import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// 🔥 Tooltip مخصص عشان يظهر البيانات بشكل شيك ويقرا التاريخ الحقيقي للنقط الوهمية
const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload && payload.length) {
    // لو دي نقطة وهمية (عشان تفرد الخط)، هنقرا التاريخ الأصلي بتاعها
    const realTime = payload[0].payload.original_time || label;
    let dateStr = realTime;
    
    const d = new Date(realTime);
    if (!isNaN(d)) {
      dateStr = d.toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    }

    return (
      <div className="bg-white px-4 py-3 rounded-xl shadow-[0_4px_15px_rgba(0,0,0,0.08)] border border-gray-100 text-center">
        <p className="text-xs text-gray-500 font-bold mb-1">{dateStr}</p>
        <p className="text-sm font-black text-gray-800">
          {payload[0].value} <span className="text-[10px] text-gray-400 font-bold ml-1">{unit}</span>
        </p>
      </div>
    );
  }
  return null;
};

const VitalsChart = ({ data, dataKey, color, unit, timeRange }) => {
  
  // 🔥 السحر هنا: لو داتا نقطة واحدة، هنعملها استنساخ عشان ترسم خط كامل
  let processedData = [];
  if (data && data.length === 1) {
    processedData = [
      { ...data[0], original_time: data[0].time_label, time_label: ' ' }, // نقطة وهمية في البداية
      { ...data[0] },                                                     // النقطة الحقيقية في النص
      { ...data[0], original_time: data[0].time_label, time_label: '  ' } // نقطة وهمية في النهاية
    ];
  } else if (data && data.length > 1) {
    processedData = data;
  }

  // لو مفيش داتا خالص
  if (processedData.length === 0) {
    return (
      <div className="w-full h-56 mt-4 flex items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        <span className="text-[11px] font-bold uppercase tracking-widest">No Data Available</span>
      </div>
    );
  }

  // 🔥 تنسيق شكل محور السينات بناءً على الفلتر (ساعات أو أيام)
  const formatXAxis = (tickItem) => {
    if (tickItem === ' ' || tickItem === '  ') return ''; // إخفاء تسمية النقط الوهمية
    
    const d = new Date(tickItem);
    if (!isNaN(d)) {
       // لو الفلتر 24 ساعة، اعرض الساعة بس (عشان نتجنب تكرار Jun 30)
       if (timeRange === '24h') {
         return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
       } else {
         return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
       }
    }
    return tickItem;
  };

  return (
    <div className="w-full h-56 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={processedData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.25} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />

          <XAxis 
            dataKey="time_label" 
            axisLine={false} 
            tickLine={false} 
            tickFormatter={formatXAxis}
            tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }}
            dy={10} 
            minTickGap={20}
          />

          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }}
            dx={-10} 
            domain={['auto', 'auto']} 
          />

          <Tooltip 
            content={<CustomTooltip unit={unit} />} 
            cursor={{ stroke: '#e5e7eb', strokeWidth: 2, strokeDasharray: '4 4' }} 
          />

          <Area 
            type="monotone" 
            dataKey={dataKey} 
            stroke={color} 
            strokeWidth={2.5} 
            fill={`url(#gradient-${dataKey})`}
            dot={{ r: 4, fill: '#fff', stroke: color, strokeWidth: 2 }}
            activeDot={{ r: 6, fill: color, stroke: '#fff', strokeWidth: 2 }}
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VitalsChart;