import React from "react";
import { useNavigate } from "react-router-dom";
import { X, UserSquare, Clock } from "lucide-react";

const ActionSelectorModal = ({ isOpen, patient, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen || !patient) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center transform transition-all">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition">
          <X size={20} />
        </button>
        
        <h2 className="text-lg font-bold text-gray-800 mb-1 mt-2">Select Action</h2>
        <p className="text-sm text-gray-500 mb-6">
          Where do you want to go for <strong className="text-[#1e73be]">{patient.name}</strong>?
        </p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={() => navigate('/patient-details', { state: { patient } })}
            className="flex items-center justify-center gap-3 w-full bg-blue-50 text-[#1e73be] border border-blue-100 py-3 rounded-xl font-bold hover:bg-[#1e73be] hover:text-white transition group"
          >
            <UserSquare size={20} className="group-hover:text-white" />
            Patient Details
          </button>
          
          <button 
            onClick={() => navigate('/medicine-schedule', { state: { patient } })}
            className="flex items-center justify-center gap-3 w-full bg-emerald-50 text-[#10b981] border border-emerald-100 py-3 rounded-xl font-bold hover:bg-[#10b981] hover:text-white transition group"
          >
            <Clock size={20} className="group-hover:text-white" />
            Medication Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionSelectorModal;