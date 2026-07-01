// import React, { useState, useEffect } from "react";
// import { X, Search, UserPlus, Loader2, ArrowLeft, Watch } from "lucide-react";
// import api from "../../api/axiosInstance";

// const AddPatientModal = ({ isOpen, onClose }) => {
//   // 🔍 States البحث
//   const [searchTerm, setSearchTerm] = useState("");
//   const [availablePatients, setAvailablePatients] = useState([]);
//   const [isLoadingSearch, setIsLoadingSearch] = useState(false);
  
//   // ⌚ States الإضافة وربط الجهاز
//   const [selectedPatient, setSelectedPatient] = useState(null); // المريض اللي الدكتور اختاره
//   const [deviceUid, setDeviceUid] = useState(""); // رقم الأسورة
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // 1. البحث عن المرضى (Debounce)
//   useEffect(() => {
//     if (!isOpen || selectedPatient) return; 

//     const fetchAvailablePatients = async () => {
//       try {
//         setIsLoadingSearch(true);
//         const res = await api.get("/doctor/patients/available", {
//           params: { search: searchTerm, page: 1, per_page: 5 }
//         });
//         setAvailablePatients(res.data.data || []);
//       } catch (error) {
//         console.error("Error fetching available patients:", error);
//         setAvailablePatients([]);
//       } finally {
//         setIsLoadingSearch(false);
//       }
//     };

//     const delayDebounce = setTimeout(() => fetchAvailablePatients(), 500);
//     return () => clearTimeout(delayDebounce);
//   }, [searchTerm, isOpen, selectedPatient]);

//   // 2. دالة إرسال الريكويست النهائي للباك إند
//   const handleConfirmAdd = async () => {
//     if (!deviceUid.trim()) return;

//     try {
//       setIsSubmitting(true);
      
//       // 🔥 ضفنا الـ device_uid في الـ Body زي ما الباك إند طالب
//       await api.post(`/doctor/patients/${selectedPatient.id}/add`, {
//         device_uid: deviceUid
//       });
      
//       alert("Patient and Medical Device linked successfully! ✅");
      
//       // نقفل ونعمل ريفرش
//       handleClose();
//       window.location.reload(); 
      
//     } catch (error) {
//       console.error("Error adding patient:", error);
//       alert("Failed to link patient. Please check the Device UID and try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // دالة تنظيف الـ States لما نقفل النافذة
//   const handleClose = () => {
//     setSearchTerm("");
//     setSelectedPatient(null);
//     setDeviceUid("");
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
//       <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
        
//         {/* ==========================================
//             هيدر النافذة
//             ========================================== */}
//         <div className="bg-[#f4f7fa] p-6 border-b border-gray-100 shrink-0">
//           <div className="flex justify-between items-center mb-2">
//             <h3 className="font-black text-[#1c4d79] text-xl flex items-center gap-2">
//               {selectedPatient ? (
//                 <>
//                   <button onClick={() => setSelectedPatient(null)} className="hover:bg-gray-200 p-1 rounded-full transition-all mr-1">
//                     <ArrowLeft size={20} className="text-[#1c4d79]" />
//                   </button>
//                   Link Medical Bracelet
//                 </>
//               ) : (
//                 <><UserPlus size={22} className="text-[#10b981]" /> Add New Patient</>
//               )}
//             </h3>
//             <button onClick={handleClose} className="text-gray-400 hover:text-red-500 transition-colors bg-white p-1 rounded-full shadow-sm">
//               <X size={20} />
//             </button>
//           </div>

//           {!selectedPatient && (
//             <div className="relative flex items-center w-full mt-4">
//               <Search size={18} className="absolute left-4 text-gray-400" />
//               <input 
//                 type="text" 
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 placeholder="Search patient by email or name..." 
//                 className="w-full bg-white border border-gray-200 pl-11 pr-4 py-3 rounded-xl outline-none focus:border-[#1e73be] focus:ring-2 focus:ring-[#1e73be]/20 transition-all text-sm font-bold text-gray-700 shadow-sm"
//               />
//             </div>
//           )}
//         </div>

//         {/* ==========================================
//             المحتوى (البحث أو ربط الجهاز)
//             ========================================== */}
//         <div className="p-6 overflow-y-auto flex-1 bg-gray-50/30">
          
//           {/* 📍 الخطوة الأولى: لستة البحث */}
//           {!selectedPatient ? (
//             isLoadingSearch ? (
//               <div className="flex flex-col items-center justify-center py-10 text-[#1e73be]">
//                 <Loader2 className="animate-spin mb-2" size={32} />
//                 <span className="text-sm font-bold animate-pulse">Searching...</span>
//               </div>
//             ) : availablePatients.length === 0 ? (
//               <div className="flex flex-col items-center justify-center py-10 text-gray-400">
//                 <span className="text-5xl mb-3">🔍</span>
//                 <p className="text-sm font-bold uppercase tracking-wider">No patients found</p>
//               </div>
//             ) : (
//               <div className="flex flex-col gap-3">
//                 {availablePatients.map((patient) => (
//                   <div key={patient.id} className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 rounded-full bg-[#1e73be]/10 text-[#1e73be] flex items-center justify-center font-black text-lg uppercase">
//                         {patient.name ? patient.name.charAt(0) : "P"}
//                       </div>
//                       <div>
//                         <h4 className="font-black text-gray-800 text-sm capitalize">{patient.name || "Unknown"}</h4>
//                         <p className="text-xs text-gray-500 font-medium">{patient.email}</p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => setSelectedPatient(patient)}
//                       className="flex items-center gap-2 bg-[#10b981] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#059669] transition-all shadow-sm"
//                     >
//                       Select
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )
//           ) : (
            
//             /* 📍 الخطوة التانية: إدخال الـ Device UID */
//             <div className="flex flex-col items-center text-center animate-in slide-in-from-right-4 duration-300">
//               <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-md">
//                 <Watch size={32} className="text-[#1e73be]" />
//               </div>
//               <h4 className="text-lg font-black text-gray-800 capitalize mb-1">{selectedPatient.name}</h4>
//               <p className="text-sm text-gray-500 font-medium mb-6">{selectedPatient.email}</p>
              
//               <div className="w-full text-left">
//                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
//                   Enter Device UID (MAC Address)
//                 </label>
//                 <input 
//                   type="text" 
//                   value={deviceUid}
//                   onChange={(e) => setDeviceUid(e.target.value)}
//                   placeholder="e.g. 00:1B:44:11:3A:B7" 
//                   className="w-full bg-white border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-[#1e73be] focus:ring-2 focus:ring-[#1e73be]/20 transition-all text-sm font-bold text-gray-700 shadow-sm mb-6 uppercase"
//                 />
//               </div>

//               <button
//                 onClick={handleConfirmAdd}
//                 disabled={!deviceUid.trim() || isSubmitting}
//                 className="w-full flex items-center justify-center gap-2 bg-[#1e73be] text-white px-6 py-3.5 rounded-xl text-sm font-bold hover:bg-[#1c4d79] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
//               >
//                 {isSubmitting ? (
//                   <><Loader2 size={18} className="animate-spin" /> Linking Device...</>
//                 ) : (
//                   <><Watch size={18} /> Confirm & Link Patient</>
//                 )}
//               </button>
//             </div>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddPatientModal;
import React, { useState } from "react";
import api from "../../api/axiosInstance";
import { Loader2, X, Search, Link as LinkIcon } from "lucide-react";

const AddPatientModal = ({ isOpen, onClose, onSuccess }) => {
  const [searchEmail, setSearchEmail] = useState("");
  const [foundPatient, setFoundPatient] = useState(null);
  const [deviceUid, setDeviceUid] = useState("");
  
  const [isSearching, setIsSearching] = useState(false);
  const [isLinking, setIsLinking] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setSearchEmail("");
    setFoundPatient(null);
    setDeviceUid("");
    onClose();
  };

  const handleSearchPatient = async () => {
    if (!searchEmail) {
      alert("Please enter an email to search.");
      return;
    }

    try {
      setIsSearching(true);
const res = await api.get(`/doctor/patients/available?email=${searchEmail}`);      
      if (res.data.data) {
        setFoundPatient(res.data.data);
      } else {
        alert("No patient found with this email.");
      }
    } catch (err) {
      console.error("Search error:", err);
      alert(err.response?.data?.message || "Patient not found.");
      setFoundPatient(null);
    } finally {
      setIsSearching(false);
    }
  };

  const handleLinkPatient = async () => {
    if (!deviceUid) {
      alert("Please enter the Device UID.");
      return;
    }

    try {
      setIsLinking(true);
      await api.post(`/doctor/patients/${foundPatient.id}/add`, {
        device_uid: deviceUid,
        status: "active"
      });
      
      alert("Patient has been successfully linked to the smart wristband! ✅");
      onSuccess(); 
      handleClose(); 
    } catch (err) {
      console.error("Link error:", err);
      alert(err.response?.data?.message || "Failed to link patient.");
    } finally {
      setIsLinking(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white p-8 rounded-3xl w-full max-w-md animate-in fade-in zoom-in duration-200 shadow-2xl">
        
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black text-[#1c4d79]">Link New Patient</h3>
          <button onClick={handleClose} className="text-gray-400 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        {!foundPatient ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Search Patient Email</label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="patient@example.com" 
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1e73be] transition-all"
                />
              </div>
            </div>
            <button 
              onClick={handleSearchPatient}
              disabled={isSearching}
              className="w-full bg-[#1e73be] text-white py-3.5 rounded-xl font-bold hover:bg-[#155a96] transition-all flex justify-center items-center gap-2 shadow-md"
            >
              {isSearching ? <Loader2 size={20} className="animate-spin" /> : "Search Patient"}
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 mb-2 shadow-sm">
              <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Patient Found</p>
              <p className="text-xl font-black text-[#1c4d79]">{foundPatient.name}</p>
              <p className="text-sm font-medium text-gray-500">{foundPatient.email}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Assign Device UID</label>
              <div className="relative">
                <LinkIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="e.g. ESP32_MED_004" 
                  value={deviceUid}
                  onChange={(e) => setDeviceUid(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1e73be] transition-all"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setFoundPatient(null)}
                className="w-1/3 bg-gray-100 text-gray-600 py-3.5 rounded-xl font-bold hover:bg-gray-200 transition-all"
              >
                Back
              </button>
              <button 
                onClick={handleLinkPatient}
                disabled={isLinking}
                className="w-2/3 bg-[#10b981] text-white py-3.5 rounded-xl font-bold hover:bg-[#059669] transition-all flex justify-center items-center gap-2 shadow-md"
              >
                {isLinking ? <Loader2 size={20} className="animate-spin" /> : "Confirm & Link"}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddPatientModal;