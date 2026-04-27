// import React, { useState, useEffect } from "react";
// import api from "../api/axiosInstance";
// import Sidebar from "../components/layout/Sidebar";
// import Navbar from "../components/layout/Navbar";
// import StatsGrid from "../components/dashboard/StatsGrid";
// import PatientTable from "../components/dashboard/PatientTable";
// import RecentAlerts from "../components/dashboard/RecentAlerts";

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         setLoading(true);
//         // الداتا دلوقتي بتيجي شاملة (stats, patients, alerts)
//         const res = await api.get("/dashboard-data");
//         setData(res.data);
//       } catch (err) {
//         console.error("Connection failed", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboardData();
//   }, []);

//   if (loading) return (
//     <div className="h-screen w-screen flex items-center justify-center bg-[#f4f7fa]">
//        <div className="animate-bounce text-[#1e73be] font-black text-2xl">🩺 Loading Clinic Hub...</div>
//     </div>
//   );

//   return (
//     <div className="flex bg-[#f4f7fa] h-screen overflow-hidden">
//       <Sidebar />
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <Navbar />
        
//         <main className="p-10 flex-1 overflow-y-auto custom-scrollbar">
//           {/* الإحصائيات العلوية */}
//           <StatsGrid stats={data?.stats} />

//           {/* القسم السفلي: الجدول (يسار) والتنبيهات (يمين) */}
//           <div className="flex flex-col xl:flex-row gap-10 mt-2 items-start">
            
//             {/* الجدول بياخد المساحة الأكبر */}
//             <div className="flex- [2] w-full">
//                <PatientTable patients={data?.patients} />
//             </div>

//             {/* التنبيهات ثابتة العرض في الشاشات الكبيرة */}
//             <RecentAlerts alerts={data?.alerts} />

//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import StatsGrid from "../components/dashboard/StatsGrid";
import GenericTable from "../components/ui/GenericTable"; // المكون الجديد
import StatusCell from "../components/dashboard/StatusCell";
import RecentAlerts from "../components/dashboard/RecentAlerts";
import api from "../api/axiosInstance";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // عناوين الجدول كما في الصورة
  const columns = ["Patient Name", "Status", "Last update", "Details"];

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        // الطلب الحقيقي من الباك إند
        const res = await api.get("/dashboard-data");
        setData(res.data);
      } catch (err) {
        console.error("API Error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  // دالة رسم سطر المريض (Logic خاص بالداشبورد فقط)
  const renderPatientRow = (patient, index) => (
    <tr key={patient.id || index} className="hover:bg-blue-50/20 transition-all border-b border-gray-50 last:border-none group">
      <td className="py-5 px-6 font-bold text-gray-800 text-sm">{patient.name}</td>
      <td className="py-5 px-6"><StatusCell status={patient.status} /></td>
      <td className="py-5 px-6 text-gray-400 text-xs font-medium">{patient.lastUpdate}</td>
      <td className="py-5 px-6 text-center">
        <button className="bg-[#1e73be] text-white px-5 py-2 rounded-xl text-xs font-bold hover:bg-[#155a96] transition-all active:scale-95 shadow-sm">
          More Details
        </button>
      </td>
    </tr>
  );

  if (loading) return <div className="h-screen flex items-center justify-center text-blue-500 font-bold">Syncing Data...</div>;

  return (
    <div className="flex bg-[#f4f7fa] h-screen overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="p-10 flex-1 overflow-y-auto">
          <StatsGrid stats={data?.stats} />
          
          <div className="flex flex-col xl:flex-row gap-10 mt-8 items-start">
            <div className="flex- [2] w-full">
              <h3 className="text-[#1e73be] font-black text-xl mb-6 italic px-2">Patient Table</h3>
              {/* استدعاء الجدول العام */}
              <GenericTable 
                columns={columns} 
                data={data?.patients || []} 
                renderRow={renderPatientRow} 
              />
            </div>
            <RecentAlerts alerts={data?.alerts} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;