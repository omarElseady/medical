import React from "react";
import StatusCell from "./StatusCell";
import { Clock } from "lucide-react";

const PatientRow = ({ patient }) => {
  return (
    <tr className="hover:bg-blue-50/30 transition-all duration-200 group border-b border-gray-50 last:border-none">
      <td className="py-5 px-4 font-bold text-gray-800 text-sm">
        {patient.name}
      </td>
      
      <td className="py-5 px-4">
        <StatusCell status={patient.status} />
      </td>
      
      <td className="py-5 px-4">
        <div className="flex items-center gap-2 text-gray-400 text-xs font-medium">
          <Clock size={14} className="text-emerald-400" />
          {patient.lastUpdate}
        </div>
      </td>
      
      <td className="py-5 px-4 text-center">
        <button className="bg-[#1e73be] text-white px-5 py-2 rounded-xl text-xs font-bold hover:bg-[#155a96] transition-all shadow-sm hover:shadow-md active:scale-95">
          More Details
        </button>
      </td>
    </tr>
  );
};

export default PatientRow;