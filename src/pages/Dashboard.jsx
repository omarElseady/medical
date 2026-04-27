import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import StatsGrid from "../components/dashboard/StatsGrid";
import PatientTable from "../components/dashboard/PatientTable";
import RecentAlerts from "../components/dashboard/RecentAlerts";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // الداتا دلوقتي بتيجي شاملة (stats, patients, alerts)
        const res = await api.get("/dashboard-data");
        setData(res.data);
      } catch (err) {
        console.error("Connection failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#f4f7fa]">
       <div className="animate-bounce text-[#1e73be] font-black text-2xl">🩺 Loading Clinic Hub...</div>
    </div>
  );

  return (
    <div className="flex bg-[#f4f7fa] h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="p-10 flex-1 overflow-y-auto custom-scrollbar">
          {/* الإحصائيات العلوية */}
          <StatsGrid stats={data?.stats} />

          {/* القسم السفلي: الجدول (يسار) والتنبيهات (يمين) */}
          <div className="flex flex-col xl:flex-row gap-10 mt-2 items-start">
            
            {/* الجدول بياخد المساحة الأكبر */}
            <div className="flex- [2] w-full">
               <PatientTable patients={data?.patients} />
            </div>

            {/* التنبيهات ثابتة العرض في الشاشات الكبيرة */}
            <RecentAlerts alerts={data?.alerts} />

          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;