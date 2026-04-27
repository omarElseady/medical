import React from "react";
import { useForm } from "react-hook-form";
import { X } from "lucide-react";
import Input from "../ui/Input";
import api from "../../api/axiosInstance";
import toast from "react-hot-toast";

const MedicineFormModal = ({ onClose, initialData, refreshData }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: initialData || {} // بيحط البيانات لو بنعدل
  });

  const onSubmit = async (data) => {
    try {
      if (initialData) {
        // تحديث دواء موجود
        await api.put(`/medicine/${initialData.id}`, data);
        toast.success("Updated successfully");
      } else {
        // إضافة دواء جديد
        await api.post("/medicine", data);
        toast.success("Added successfully");
      }
      refreshData();
      onClose();
    } catch (err) {
      toast.error("Process failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded- [2rem] w-full max-w-lg p-8 relative shadow-2xl animate-scaleUp">
        <button onClick={onClose} className="absolute right-6 top-6 text-gray-400 hover:text-red-500">
          <X size={24} />
        </button>
        
        <h2 className="text-[#1c4d79] font-black text-2xl mb-8 italic">
          {initialData ? "Edit Medication" : "Add New Medication"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Medicine Name" {...register("name", {required: true})} />
          <Input label="Dosage" placeholder="e.g. 500mg" {...register("dosage")} />
          <Input label="Scheduled Time" placeholder="e.g. 8:00 AM" {...register("time")} />
          <Input label="Patient Name" {...register("patientName")} />
          <Input label="Notes" {...register("notes")} />
          
          <button type="submit" className="w-full bg-[#1e73be] text-white py-4 rounded-xl font-bold mt-6 shadow-lg hover:bg-[#155a96] transition-all">
            {initialData ? "Save Changes" : "Create Record"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default MedicineFormModal;