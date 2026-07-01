
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Plus, UserSquare, Clock, MessageSquare, X } from "lucide-react";
// import Sidebar from "../components/layout/Sidebar";
// import Navbar from "../components/layout/Navbar";
// import StatsGrid from "../components/dashboard/StatsGrid";
// import GenericTable from "../components/ui/GenericTable";
// import AddPatientModal from "../components/modals/AddPatientModal";
// import api from "../api/axiosInstance";

// const Dashboard = () => {
//   const navigate = useNavigate();

//   // 🔥 فصلنا الـ States عشان البحث ميأثرش على الإحصائيات
//   const [stats, setStats] = useState(null);
//   const [patients, setPatients] = useState([]);
//   const [loadingStats, setLoadingStats] = useState(true);
//   const [loadingPatients, setLoadingPatients] = useState(true);
  
//   // 🔍 State الخاصة بكلمة البحث
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);

//   // 🔥 States الخاصة بالصفحات
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   const columns = ["Patient Name", "Status", "Actions"];

//   const [noteModal, setNoteModal] = useState({ isOpen: false, patient: null });
// const [noteText, setNoteText] = useState("");
// const [isSubmittingNote, setIsSubmittingNote] = useState(false);

//   // 1. جلب الإحصائيات (بتشتغل مرة واحدة بس أول ما الصفحة تفتح)
//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await api.get("/doctor/dashboard/stats");
//         setStats(res.data.data);
//       } catch (err) {
//         console.error("Stats API Error", err);
//       } finally {
//         setLoadingStats(false);
//       }
//     };
//     fetchStats();
//   }, []);

//   // 2. 🔍 جلب المرضى (بتشتغل وتتحدث كل ما كلمة البحث تتغير)
// useEffect(() => {
//     const fetchPatients = async () => {
//       try {
//         setLoadingPatients(true);
//         const res = await api.get("/doctor/patients", {
//           params: {
//             search: searchTerm,
//             page: currentPage, // 🔥 بقت ديناميك
//             per_page: 5 // خليناها 5 مثلاً أو 15 زي ما تحب عشان نجرب
//           }
//         });
        
//         setPatients(res.data.data || []);
        
//         // 🔥 حفظ إجمالي عدد الصفحات
//         if (res.data.pagination) {
//           setTotalPages(res.data.pagination.last_page || 1);
//         }
//       } catch (err) {
//         console.error("Patients API Error", err);
//         setPatients([]);
//       } finally {
//         setLoadingPatients(false);
//       }
//     };

//     const delayDebounceFn = setTimeout(() => {
//       fetchPatients();
//     }, 500);

//     return () => clearTimeout(delayDebounceFn);
//   }, [searchTerm, currentPage]); // 🔥 ضفنا currentPage عشان لما تتغير يعمل Fetch

//   // 🔥 لو الدكتور كتب حاجة في البحث، نرجعه للصفحة الأولى أوتوماتيك
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchTerm]);

//   const getStatusStyle = (status) => {
//     const s = status?.toLowerCase() || "";
//     if (s === "good" || s === "normal") return "bg-green-100 text-green-700 border-green-200";
//     if (s === "critical") return "bg-red-100 text-red-700 border-red-200";
//     if (s === "warning") return "bg-yellow-100 text-yellow-700 border-yellow-200";
//     return "bg-gray-100 text-gray-700 border-gray-200"; 
//   };

// const renderPatientRow = (patient, index) => (
//     <tr key={patient.id || index} className="hover:bg-blue-50/20 transition-all border-b border-gray-50 last:border-none group">
//       <td className="py-5 px-6 font-bold text-gray-800 text-sm capitalize">{patient.name}</td>
//       <td className="py-5 px-6">
//         <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full border ${getStatusStyle(patient.status)}`}>
//           {patient.status || "Unknown"}
//         </span>
//       </td>
//       <td className="py-5 px-6 text-center">
//         {/* 🔥 خلينا الـ flex-wrap عشان لو الشاشة صغرت الأزرار تنزل تحت بعض بشياكة */}
//         <div className="flex items-center justify-center gap-2 flex-wrap">
          
//           <button 
//             onClick={() => navigate('/patient-details', { state: { patient } })}
//             className="flex items-center gap-1.5 bg-blue-50 text-[#1e73be] border border-blue-100 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-[#1e73be] hover:text-white transition-all active:scale-95 shadow-sm"
//           >
//             <UserSquare size={14} /> Details
//           </button>
          
//           <button 
//             onClick={() => navigate('/medicine-schedule', { state: { patient } })}
//             className="flex items-center gap-1.5 bg-emerald-50 text-[#10b981] border border-emerald-100 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-[#10b981] hover:text-white transition-all active:scale-95 shadow-sm"
//           >
//             <Clock size={14} /> Medicine
//           </button>
//           <button 
//   onClick={() => navigate('/medical-history', { state: { patient: patient } })}
//             className="flex items-center gap-1.5 bg-purple-100 text-purple-600 border border-emerald-100 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-purple-600 hover:text-white transition-all active:scale-95 shadow-sm"
// >
//   Medical History
// </button>

//           {/* 🔥 الزرار الجديد (Add Note) */}
//           <button 
//             onClick={() => setNoteModal({ isOpen: true, patient })}
//             className="flex items-center gap-1.5 bg-purple-50 text-purple-600 border border-purple-100 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-purple-600 hover:text-white transition-all active:scale-95 shadow-sm"
//           >
//             <MessageSquare size={14} /> Add Note
//           </button>
          
//         </div>
//       </td>
//     </tr>
//   );


//   // 🔥 دالة إرسال الملاحظة (النسخة المتوافقة 100% مع الـ API)
//   const handleSendNote = async () => {
//     if (!noteText.trim()) return;
    
//     try {
//       setIsSubmittingNote(true);
      
//       // غيرنا الـ Key لـ "note" زي ما الـ Error طلب بالظبط
//       await api.post(`/doctor/patients/${noteModal.patient.id}/notes`, {
//         note: noteText
//       });
      
//       // تفريغ الحقل وقفل الـ Modal بعد النجاح
//       setNoteText("");
//       setNoteModal({ isOpen: false, patient: null });
//       alert("Note sent successfully to the patient! ✅"); 
      
//     } catch (error) {
//       console.error("Error sending note:", error);
//       alert("Failed to send note. Please try again.");
//     } finally {
//       setIsSubmittingNote(false);
//     }
//   };

//   return (
//     <div className="flex bg-[#f4f7fa] h-screen overflow-hidden font-sans">
//       <Sidebar />
//       <div className="flex-1 flex flex-col overflow-hidden">
        
//         {/* 🔥 مررنا الـ setSearchTerm للـ Navbar */}
//         <Navbar onSearch={setSearchTerm} />
        
//         <main className="p-10 flex-1 overflow-y-auto relative">
          
//           {loadingStats ? (
//             <div className="h-32 flex items-center justify-center text-blue-500 animate-pulse font-bold">Loading Stats...</div>
//           ) : (
//             <StatsGrid stats={stats} />
//           )}
          
//           <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-gray-50 w-full">
//             <div className="flex justify-between items-center mb-6 px-2">
//               <h3 className="text-[#1e73be] font-black text-xl italic">
//                 Patient Table 
//                 {/* إظهار كلمة البحث لو موجودة */}
//                 {searchTerm && <span className="text-gray-400 text-sm ml-2 font-medium not-italic">(Searching: "{searchTerm}")</span>}
//               </h3>
//               <button 
//                 onClick={() => setIsAddModalOpen(true)}
//                 className="flex items-center gap-2 bg-[#10b981] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#059669] transition-all active:scale-95 shadow-md"
//               >
//                 <Plus size={18} strokeWidth={3} /> Add Patient
//               </button>
//             </div>
            
//             {loadingPatients ? (
//               <div className="py-10 flex items-center justify-center text-[#1e73be] font-bold animate-pulse">
//                 Searching... 🔍
//               </div>
//             ) : patients.length === 0 ? (
//                <div className="py-12 flex flex-col items-center justify-center text-gray-400">
//                  <span className="text-4xl mb-3">📭</span>
//                  <p className="text-sm font-bold">No patients found {searchTerm && `for "${searchTerm}"`}</p>
//                </div>
//             ) : (
//               // 🔥 هنا استخدمنا الـ <> عشان نضم الجدول والزراير مع بعض
//               <>
//                 <GenericTable columns={columns} data={patients} renderRow={renderPatientRow} />
                
//                 {/* ==========================================
//                     🔥 شريط الـ Pagination (بيظهر لو فيه أكتر من صفحة)
//                     ========================================== */}
//                 {totalPages > 1 && (
//                   <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-6 px-2">
//                     <span className="text-sm font-medium text-gray-500">
//                       Page <strong className="text-[#1c4d79]">{currentPage}</strong> of <strong className="text-[#1c4d79]">{totalPages}</strong>
//                     </span>
                    
//                     <div className="flex gap-2">
//                       <button 
//                         onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                         disabled={currentPage === 1}
//                         className="px-4 py-2 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-[#1e73be] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                       >
//                         Previous
//                       </button>
                      
//                       <button 
//                         onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                         disabled={currentPage === totalPages}
//                         className="px-4 py-2 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-[#1e73be] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                       >
//                         Next
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
            
//           </div>
          
//         </main>
//       </div>

//       <AddPatientModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
//         {/* ==========================================
//           🔥 نافذة إرسال الملاحظات (Add Note Modal)
//           ========================================== */}
//       {noteModal.isOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            
//             {/* الهيدر */}
//             <div className="bg-[#f4f7fa] px-6 py-4 flex justify-between items-center border-b border-gray-100">
//               <h3 className="font-black text-[#1c4d79] flex items-center gap-2">
//                 <MessageSquare size={18} className="text-purple-600" />
//                 Send Note to <span className="capitalize text-purple-600">{noteModal.patient?.name}</span>
//               </h3>
//               <button 
//                 onClick={() => {
//                   setNoteModal({ isOpen: false, patient: null });
//                   setNoteText("");
//                 }}
//                 className="text-gray-400 hover:text-red-500 transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {/* محتوى الـ Modal */}
//             <div className="p-6">
//               <p className="text-sm text-gray-500 mb-3 font-medium">
//                 This note will be sent as a push notification to the patient's mobile app.
//               </p>
//               <textarea
//                 value={noteText}
//                 onChange={(e) => setNoteText(e.target.value)}
//                 placeholder="Type your medical note or instructions here..."
//                 className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none text-sm font-medium text-gray-700"
//               ></textarea>
//             </div>

//             {/* الأزرار */}
//             <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
//               <button
//                 onClick={() => {
//                   setNoteModal({ isOpen: false, patient: null });
//                   setNoteText("");
//                 }}
//                 className="px-4 py-2 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-200 transition-all"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSendNote}
//                 disabled={!noteText.trim() || isSubmittingNote}
//                 className="px-5 py-2 rounded-xl text-sm font-bold bg-purple-600 text-white hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md"
//               >
//                 {isSubmittingNote ? "Sending..." : "Send Note 🚀"}
//               </button>
//             </div>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, UserSquare, Clock, MessageSquare, X, Trash2 } from "lucide-react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import StatsGrid from "../components/dashboard/StatsGrid";
import GenericTable from "../components/ui/GenericTable";
import AddPatientModal from "../components/modals/AddPatientModal";
import api from "../api/axiosInstance";

const Dashboard = () => {
  const navigate = useNavigate();

  // 🔥 فصلنا الـ States عشان البحث ميأثرش على الإحصائيات
  const [stats, setStats] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingPatients, setLoadingPatients] = useState(true);
  
  // 🔍 State الخاصة بكلمة البحث
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // 🔥 State جديدة لتحديث الجدول بعد إضافة أو حذف مريض
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // 🔥 States الخاصة بالصفحات
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const columns = ["Patient Name", "Actions"];

  const [noteModal, setNoteModal] = useState({ isOpen: false, patient: null });
  const [noteText, setNoteText] = useState("");
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);

  // 1. جلب الإحصائيات (بتشتغل مرة واحدة بس أول ما الصفحة تفتح)
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/doctor/dashboard/stats");
        setStats(res.data.data);
      } catch (err) {
        console.error("Stats API Error", err);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStats();
  }, []);

  // 2. 🔍 جلب المرضى (بتشتغل وتتحدث كل ما كلمة البحث تتغير أو عند تحديث الجدول)
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoadingPatients(true);
        const res = await api.get("/doctor/patients", {
          params: {
            search: searchTerm,
            page: currentPage,
            per_page: 5
          }
        });
        
        setPatients(res.data.data || []);
        
        if (res.data.pagination) {
          setTotalPages(res.data.pagination.last_page || 1);
        }
      } catch (err) {
        console.error("Patients API Error", err);
        setPatients([]);
      } finally {
        setLoadingPatients(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchPatients();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, currentPage, refreshTrigger]); // 🔥 ضفنا refreshTrigger هنا

  // 🔥 لو الدكتور كتب حاجة في البحث، نرجعه للصفحة الأولى أوتوماتيك
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const getStatusStyle = (status) => {
    const s = status?.toLowerCase() || "";
    if (s === "good" || s === "normal") return "bg-green-100 text-green-700 border-green-200";
    if (s === "critical") return "bg-red-100 text-red-700 border-red-200";
    if (s === "warning") return "bg-yellow-100 text-yellow-700 border-yellow-200";
    return "bg-gray-100 text-gray-700 border-gray-200"; 
  };

  // 🔥 دالة فك الارتباط (Unlink)
  const handleUnlinkPatient = async (patientId) => {
    if (!window.confirm("Are you sure you want to unlink this patient?")) return;

    try {
      await api.delete(`/doctor/patients/${patientId}/unlink`);
      alert("Patient has been successfully unlinked from your list. 🗑️");
      setRefreshTrigger(prev => prev + 1); // تحديث الجدول فوراً
    } catch (err) {
      console.error("Unlink error:", err);
      alert(err.response?.data?.message || "Failed to unlink patient.");
    }
  };

  const renderPatientRow = (patient, index) => (
    <tr key={patient.id || index} className="hover:bg-blue-50/20 transition-all border-b border-gray-50 last:border-none group">
      <td className="py-5 px-6 font-bold text-gray-800 text-sm capitalize">{patient.name}</td>
      
      <td className="py-5 px-6 text-center">
        <div className="flex items-center justify-around gap-12 flex-wrap">
          
          <button 
            onClick={() => navigate('/patient-details', { state: { patient } })}
            className="flex items-center gap-1.5 bg-blue-50 text-[#1e73be] border border-blue-100 px-12 py-3 rounded-xl text-xs font-bold hover:bg-[#1e73be] hover:text-white transition-all active:scale-95 shadow-sm"
          >
            <UserSquare size={14} /> Details
          </button>
          
          <button 
            onClick={() => navigate('/medicine-schedule', { state: { patient } })}
            className="flex items-center gap-1.5 bg-emerald-50 text-[#10b981] border border-emerald-100 px-12 py-3 rounded-xl text-xs font-bold hover:bg-[#10b981] hover:text-white transition-all active:scale-95 shadow-sm"
          >
            <Clock size={14} /> Medicine
          </button>
          
          <button 
            onClick={() => navigate('/medical-history', { state: { patient: patient } })}
            className="flex items-center gap-1.5 bg-purple-100 text-purple-600 border border-emerald-100 px-12 py-3 rounded-xl text-xs font-bold hover:bg-purple-600 hover:text-white transition-all active:scale-95 shadow-sm"
          >
            Medical History
          </button>

          <button 
            onClick={() => setNoteModal({ isOpen: true, patient })}
            className="flex items-center gap-1.5 bg-purple-50 text-purple-600 border border-purple-100 px-12 py-3 rounded-xl text-xs font-bold hover:bg-purple-600 hover:text-white transition-all active:scale-95 shadow-sm"
          >
            <MessageSquare size={14} /> Add Note
          </button>

          {/* 🔥 زرار فك الارتباط الجديد */}
          <button 
            onClick={() => handleUnlinkPatient(patient.id)}
            className="flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-100 px-6 py-2 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition-all active:scale-95 shadow-sm"
            title="Unlink Patient"
          >
            <Trash2 size={14} /> Unlink
          </button>
          
        </div>
      </td>
    </tr>
  );

  const handleSendNote = async () => {
    if (!noteText.trim()) return;
    
    try {
      setIsSubmittingNote(true);
      await api.post(`/doctor/patients/${noteModal.patient.id}/notes`, {
        note: noteText
      });
      
      setNoteText("");
      setNoteModal({ isOpen: false, patient: null });
      alert("Note sent successfully to the patient! ✅"); 
      
    } catch (error) {
      console.error("Error sending note:", error);
      alert("Failed to send note. Please try again.");
    } finally {
      setIsSubmittingNote(false);
    }
  };

  return (
    <div className="flex bg-[#f4f7fa] h-screen overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <Navbar onSearch={setSearchTerm} />
        
        <main className="p-10 flex-1 overflow-y-auto relative">
          
          {loadingStats ? (
            <div className="h-32 flex items-center justify-center text-blue-500 animate-pulse font-bold">Loading Stats...</div>
          ) : (
            <StatsGrid stats={stats} />
          )}
          
          <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-gray-50 w-full">
            <div className="flex justify-between items-center mb-6 px-2">
              <h3 className="text-[#1e73be] font-black text-xl italic">
                Patient Table 
                {searchTerm && <span className="text-gray-400 text-sm ml-2 font-medium not-italic">(Searching: "{searchTerm}")</span>}
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 bg-[#10b981] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#059669] transition-all active:scale-95 shadow-md"
              >
                <Plus size={18} strokeWidth={3} /> Add Patient
              </button>
            </div>
            
            {loadingPatients ? (
              <div className="py-10 flex items-center justify-center text-[#1e73be] font-bold animate-pulse">
                Searching... 🔍
              </div>
            ) : patients.length === 0 ? (
               <div className="py-12 flex flex-col items-center justify-center text-gray-400">
                 <span className="text-4xl mb-3">📭</span>
                 <p className="text-sm font-bold">No patients found {searchTerm && `for "${searchTerm}"`}</p>
               </div>
            ) : (
              <>
                <GenericTable columns={columns} data={patients} renderRow={renderPatientRow} />
                
                {totalPages > 1 && (
                  <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-6 px-2">
                    <span className="text-sm font-medium text-gray-500">
                      Page <strong className="text-[#1c4d79]">{currentPage}</strong> of <strong className="text-[#1c4d79]">{totalPages}</strong>
                    </span>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-[#1e73be] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      
                      <button 
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-[#1e73be] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
            
          </div>
          
        </main>
      </div>

      {/* 🔥 استدعاء المودال مع تمرير دالة التحديث */}
      <AddPatientModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSuccess={() => setRefreshTrigger(prev => prev + 1)}
      />

      {noteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-[#f4f7fa] px-6 py-4 flex justify-between items-center border-b border-gray-100">
              <h3 className="font-black text-[#1c4d79] flex items-center gap-2">
                <MessageSquare size={18} className="text-purple-600" />
                Send Note to <span className="capitalize text-purple-600">{noteModal.patient?.name}</span>
              </h3>
              <button 
                onClick={() => {
                  setNoteModal({ isOpen: false, patient: null });
                  setNoteText("");
                }}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-500 mb-3 font-medium">
                This note will be sent as a push notification to the patient's mobile app.
              </p>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Type your medical note or instructions here..."
                className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none text-sm font-medium text-gray-700"
              ></textarea>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => {
                  setNoteModal({ isOpen: false, patient: null });
                  setNoteText("");
                }}
                className="px-4 py-2 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSendNote}
                disabled={!noteText.trim() || isSubmittingNote}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-purple-600 text-white hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md"
              >
                {isSubmittingNote ? "Sending..." : "Send Note 🚀"}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;