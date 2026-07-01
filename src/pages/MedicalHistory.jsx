import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import api from "../api/axiosInstance";
import { Edit2, Trash2, Plus, Loader2, Search, X, Activity } from "lucide-react";

const MedicalHistory = () => {
  const { state } = useLocation();
  const patient = state?.patient;
  
  const [conditions, setConditions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); 
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    disease_name: "",
    status: "active", // active أو recovered
    diagnosed_at: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. جلب الحالات المرضية
  const fetchConditions = async () => {
    if (!patient) return;
    try {
      setIsLoading(true);
      const res = await api.get(`/doctor/patients/${patient.id}/conditions`);
      setConditions(res.data.data || []);
    } catch (err) {
      console.error("Error fetching conditions:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchConditions(); }, [patient]);

  const filteredConditions = conditions.filter(cond => 
    cond.disease_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setModalMode("add");
    setEditId(null);
    setFormData({ disease_name: "", status: "active", diagnosed_at: "", notes: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (cond) => {
    setModalMode("edit");
    setEditId(cond.id);
    const diagDate = cond.diagnosed_at ? cond.diagnosed_at.split('T')[0] : "";
    
    setFormData({
      disease_name: cond.disease_name || "",
      status: cond.status || "active",
      diagnosed_at: diagDate,
      notes: cond.notes || ""
    });
    setIsModalOpen(true);
  };

  // 2. إضافة أو تعديل
  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      const payload = { ...formData };

      if (modalMode === "add") {
        await api.post(`/doctor/patients/${patient.id}/conditions`, payload);
        alert("Medical condition added successfully! ✅");
      } else {
        await api.put(`/doctor/patients/${patient.id}/conditions/${editId}`, payload);
        alert("Medical condition updated successfully! ✅");
      }
      
      setIsModalOpen(false);
      fetchConditions();
    } catch (err) {
      console.error("Submission Error:", err);
      alert(err.response?.data?.message || "An error occurred while saving.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. حذف حالة
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    
    try {
      await api.delete(`/doctor/patients/${patient.id}/conditions/${id}`);
      fetchConditions();
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete record.");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return dateString.split('T')[0];
  };

  return (
    <div className="flex bg-[#f4f7fa] h-screen overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <main className="p-10 flex-1 overflow-y-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-black text-[#1c4d79] flex items-center ">
                <Activity className="text-[#10b981]" size={32} />
                Medical History
              </h2>
              <p className="text-gray-500 font-bold mt-1">Patient: {patient?.name || "Unknown Patient"}</p>
            </div>
            
              <div className="relative w-120 bg-white rounded-xl shadow-sm border border-gray-200">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search condition..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1e73be] text-sm font-medium"
                />
              </div>
              
              <button 
                onClick={openAddModal}
                className="bg-[#1e73be] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#155a96] transition-all shadow-sm whitespace-nowrap"
              >
                <Plus size={20} /> Add Record
              </button>
            
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-6 text-sm font-black text-gray-600">Disease / Condition</th>
                  <th className="p-6 text-sm font-black text-gray-600">Status</th>
                  <th className="p-6 text-sm font-black text-gray-600">Diagnosed At</th>
                  <th className="p-6 text-sm font-black text-gray-600">Notes</th>
                  <th className="p-6 text-sm font-black text-gray-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan="5" className="p-10 text-center"><Loader2 className="animate-spin mx-auto text-[#1e73be]" size={30} /></td></tr>
                ) : filteredConditions.length === 0 ? (
                  <tr><td colSpan="5" className="p-10 text-center text-gray-400 font-bold">No medical history found.</td></tr>
                ) : (
                  filteredConditions.map((cond) => (
                    <tr key={cond.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-6 font-black text-[#1c4d79]">{cond.disease_name}</td>
                      <td className="p-6 font-medium">
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                          cond.status === 'active' 
                            ? 'bg-red-50 text-red-600 border-red-100' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                        }`}>
                          {cond.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-6 font-medium text-gray-600">{formatDate(cond.diagnosed_at)}</td>
                      <td className="p-6 font-medium text-sm text-gray-600">
                        <span className="truncate max-w-[200px] block" title={cond.notes}>
                          {cond.notes || <span className="text-gray-300 italic">No notes</span>}
                        </span>
                      </td>
                      <td className="p-6 flex gap-3 justify-end">
                        <button onClick={() => openEditModal(cond)} className="text-emerald-500 hover:bg-emerald-50 p-2 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(cond.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
              <div className="bg-white p-8 rounded-3xl w-full max-w-md animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-[#1c4d79]">
                    {modalMode === "add" ? "Add Medical Record" : "Edit Record"}
                  </h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500"><X /></button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Disease Name</label>
                    <input type="text" value={formData.disease_name} onChange={(e) => setFormData({...formData, disease_name: e.target.value})} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" placeholder="e.g. Diabetes Type 2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Status</label>
                      <select 
                        value={formData.status} 
                        onChange={(e) => setFormData({...formData, status: e.target.value})} 
                        className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be] bg-white cursor-pointer"
                      >
                        <option value="active">Active</option>
                        <option value="recovered">Recovered</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Diagnosed At</label>
                      <input type="date" value={formData.diagnosed_at} onChange={(e) => setFormData({...formData, diagnosed_at: e.target.value})} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Notes</label>
                    <textarea 
                      rows="3"
                      value={formData.notes} 
                      onChange={(e) => setFormData({...formData, notes: e.target.value})} 
                      className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be] resize-none"
                      placeholder="Any additional notes..."
                    ></textarea>
                  </div>

                  <button 
                    onClick={handleSubmit} 
                    disabled={isSubmitting || !formData.disease_name}
                    className="w-full bg-[#10b981] text-white py-3.5 rounded-xl font-bold hover:bg-[#059669] transition-all flex justify-center items-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : "Save Record"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MedicalHistory;