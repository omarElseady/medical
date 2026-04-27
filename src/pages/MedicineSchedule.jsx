import React, { useState, useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import GenericTable from "../components/ui/GenericTable";
import MissedDosesAlert from "../components/schedule/MissedDosesAlert"; // تأكد من المسار
import { Plus, Edit, Trash2 } from "lucide-react";
import api from "../api/axiosInstance";
import MedicineFormModal from "../components/schedule/MedicineFormModal";

const MedicineSchedule = () => {
  const [medications, setMedications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMed, setSelectedMed] = useState(null);

  const columns = [
    "Medication Name", "Dosage & Frequency", "Scheduled Time", 
    "Patient Name", "Notes/Instructions", "Action/Edit"
  ];

  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const res = await api.get("/medicine-schedule");
      setMedications(res.data);
    } catch (err) {
      console.error("Fetch Error", err);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   fetchSchedule();
  // }, []);
  useEffect(() => {
  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const res = await api.get("/medicine-schedule");
      
      // 🔥 التعديل هنا: إضافة ID لكل عنصر عشان الحذف يشتغل
      const dataWithIds = res.data.map((item, index) => ({
        ...item,
        id: index + 1 // بنعطي كل سطر رقم فريد (1, 2, 3...)
      }));
      
      setMedications(dataWithIds);
    } catch (err) {
      console.error("Fetch Error", err);
    } finally {
      setLoading(false);
    }
  };
  fetchSchedule();
}, []);

  const renderMedicineRow = (med, index) => (
    <tr key={index} className="hover:bg-blue-50/20 transition-colors border-b border-gray-50 last:border-none group text-left">
      <td className="py-5 px-6 text-[#1e73be] font-bold text-sm underline cursor-pointer">{med.name}</td>
      <td className="py-5 px-6 text-gray-700 font-bold text-sm">{med.dosage}</td>
      <td className="py-5 px-6 text-gray-700 font-bold text-sm">{med.time}</td>
      <td className="py-5 px-6 text-gray-700 font-bold text-sm">{med.patientName}</td>
      <td className="py-5 px-6 text-gray-500 text-sm italic font-medium">{med.notes}</td>
      <td className="py-5 px-6">
        <div className="flex justify-center gap-5">
          <Edit size={18} className="text-emerald-500 cursor-pointer hover:scale-125 transition" onClick={() => { setSelectedMed(med); setIsModalOpen(true); }} />
<Trash2 
          size={18} 
          className="text-red-400 cursor-pointer hover:scale-125 transition-all active:text-red-700" 
          onClick={() => handleDelete(med.id)} 
        />        </div>
      </td>
    </tr>
  );
  const handleDelete = async (id) => {
  // 1. تنبيه للتأكيد قبل الحذف (عشان مفيش حاجة تتحذف غلط)
  if (window.confirm("Are you sure you want to delete this medication?")) {
    try {
      // 2. إرسال طلب الحذف للباك إند (أو الموك)
      await api.delete(`/medicine/${id}`); 
      
      // 3. تحديث الـ UI فوراً عشان السطر يختفي من الجدول
      setMedications((prev) => prev.filter((med) => med.id !== id));
      
      // 4. إشعار نجاح
      toast.success("Medication deleted successfully! 🗑️");
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete the record. ❌");
    }
  }
};

  return (
    // 1. لازم الحاوية الكبيرة تكون flex و h-screen عشان تظهر زي الداشبورد
    <div className="flex bg-[#f4f7fa] h-screen overflow-hidden">
      
      {/* 2. السايدبار على الشمال */}
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 3. الناف بار فوق */}
        <Navbar />
        
        {/* 4. منطقة المحتوى */}
        <main className="p-10 flex-1 overflow-y-auto">
          
          <div className="flex justify-between items-center mb-10">
             <MissedDosesAlert count={3} />
             
             <button 
                onClick={() => { setSelectedMed(null); setIsModalOpen(true); }}
                className="bg-[#48d1cc] text-white px-8 py-3 rounded-xl font-black text-lg shadow-lg hover:bg-[#3bb9b5] transition-all flex items-center gap-2 active:scale-95"
             >
                <Plus size={24} strokeWidth={3} />
                Add medication
             </button>
          </div>

          {loading ? (
            <div className="text-center py-20 animate-pulse text-blue-500 font-bold italic">Loading Medicine Records...</div>
          ) : (
            <GenericTable 
              columns={columns} 
              data={medications} 
              renderRow={renderMedicineRow} 
            />
          )}
        </main>
      </div>

      {/* المودال */}
      {isModalOpen && (
        <MedicineFormModal 
          onClose={() => setIsModalOpen(false)} 
          initialData={selectedMed} 
          refreshData={fetchSchedule} 
        />
      )}
    </div>
  );
};

export default MedicineSchedule;