import React from "react";
import PatientRow from "./PatientRow";

const PatientTable = ({ patients = [] }) => {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden flex-1">
      <div className="p-8 pb-4">
        <h3 className="text-[#1e73be] font-black text-xl tracking-tight italic">Patient Table</h3>
      </div>
      
      <div className="overflow-x-auto px-4 pb-4">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
              <th className="py-4 px-4">Patient Name</th>
              <th className="py-4 px-4">Status</th>
              <th className="py-4 px-4">Last update</th>
              <th className="py-4 px-4 text-center">Details</th>
            </tr>
          </thead>
          <tbody>
            {patients.length > 0 ? (
              patients.map((patient) => (
                <PatientRow key={patient.id} patient={patient} />
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-20 text-center text-gray-300 font-medium italic">
                  No patient records found in the system...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientTable;