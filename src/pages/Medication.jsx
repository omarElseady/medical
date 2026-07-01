import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import api from "../api/axiosInstance";
import { Edit2, Trash2, Plus, Loader2, Search, X } from "lucide-react";

const Medication = () => {
  const { state } = useLocation();
  const patient = state?.patient;
  
  const [meds, setMeds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); 
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    start_date: "",
    end_date: "",
    stop_reason: "", 
    frequency: 1
  });
  const [scheduledTimes, setScheduledTimes] = useState(["08:00"]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchMeds = async () => {
    if (!patient) return;
    try {
      setIsLoading(true);
      const res = await api.get(`/doctor/patients/${patient.id}/medications`);
      setMeds(res.data.data || []);
    } catch (err) {
      console.error("Error fetching meds:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchMeds(); }, [patient]);

  const filteredMeds = meds.filter(med => 
    med.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setModalMode("add");
    setEditId(null);
    setFormData({ name: "", dosage: "", start_date: "", end_date: "", stop_reason: "", frequency: 1 });
    setScheduledTimes(["08:00"]);
    setIsModalOpen(true);
  };

  const openEditModal = (med) => {
    setModalMode("edit");
    setEditId(med.id);
    
    const startDate = med.start_date ? med.start_date.split('T')[0] : "";
    const endDate = med.end_date ? med.end_date.split('T')[0] : "";
    const freq = med.doses && med.doses.length > 0 ? med.doses.length : 1;

    setFormData({
      name: med.name || "",
      dosage: med.dosage || "",
      start_date: startDate,
      end_date: endDate,
      stop_reason: med.stop_reason || "",
      frequency: freq
    });

    const times = med.doses && med.doses.length > 0 
      ? med.doses.map(d => {
          const dateObj = new Date(d.scheduled_at);
          return dateObj.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        })
      : ["08:00"];
    
    setScheduledTimes(times);
    setIsModalOpen(true);
  };

  const handleFrequencyChange = (val) => {
    const freq = parseInt(val) || 1;
    setFormData(prev => ({ ...prev, frequency: freq }));
    setScheduledTimes(Array.from({ length: freq }, (_, i) => scheduledTimes[i] || "08:00"));
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      const payload = {
        ...formData,
        patient_id: patient.id,
        scheduled_times: scheduledTimes
      };

      if (!payload.end_date) {
        delete payload.end_date;
        delete payload.stop_reason;
      }

      if (modalMode === "add") {
        await api.post("/medication", payload);
        alert("Medication added successfully! ✅");
      } else {
        await api.put(`/medication/${editId}`, payload);
        alert("Medication updated successfully! ✅");
      }
      
      setIsModalOpen(false);
      fetchMeds();
    } catch (err) {
      console.error("Submission Error:", err.response?.data || err);
      alert(err.response?.data?.message || "An error occurred while saving. Check console.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medication?")) return;
    
    try {
      await api.delete(`/medication/${id}`);
      fetchMeds();
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete medication.");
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
          
          {/* Header & Search */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-black text-[#1c4d79]">Medication Schedule</h2>
              <p className="text-gray-500 font-bold mt-1">Patient: {patient?.name || "Unknown Patient"}</p>
            </div>
            
              <div className="relative w-120 bg-white rounded-xl shadow-sm border border-gray-200">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search medicine..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1e73be] text-sm font-medium"
                />
              </div>
              
              <button 
                onClick={openAddModal}
                className="bg-[#1e73be] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#155a96] transition-all whitespace-nowrap shadow-sm"
              >
                <Plus size={20} /> Add Medication
              </button>
          </div>

          {/* ==========================================
              Table (Updated with End Date & Reason)
              ========================================== */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-6 text-sm font-black text-gray-600">Medication Name</th>
                  <th className="p-6 text-sm font-black text-gray-600">Dosage</th>
                  <th className="p-6 text-sm font-black text-gray-600">Start Date</th>
                  <th className="p-6 text-sm font-black text-gray-600">End Date</th>
                  <th className="p-6 text-sm font-black text-gray-600">Stop Reason</th>
                  <th className="p-6 text-sm font-black text-gray-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan="6" className="p-10 text-center"><Loader2 className="animate-spin mx-auto text-[#1e73be]" size={30} /></td></tr>
                ) : filteredMeds.length === 0 ? (
                  <tr><td colSpan="6" className="p-10 text-center text-gray-400 font-bold">No medications found.</td></tr>
                ) : (
                  filteredMeds.map((med) => (
                    <tr key={med.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-6 font-black text-[#1c4d79]">{med.name}</td>
                      <td className="p-6 font-medium text-gray-600">{med.dosage}</td>
                      <td className="p-6 font-medium text-gray-600">{formatDate(med.start_date)}</td>
                      
                      {/* 🔥 خلية تاريخ النهاية (لو مفيش هيكتب Ongoing) */}
                      <td className="p-6 font-medium">
                        {med.end_date ? (
                          <span className="text-red-500 font-bold">{formatDate(med.end_date)}</span>
                        ) : (
                          <span className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-emerald-100">
                            Ongoing
                          </span>
                        )}
                      </td>

                      {/* 🔥 خلية السبب */}
                      <td className="p-6 font-medium text-sm text-gray-600">
                        {med.stop_reason ? (
                          <span className="truncate max-w-[150px] block" title={med.stop_reason}>
                            {med.stop_reason}
                          </span>
                        ) : (
                          <span className="text-gray-300 italic font-bold">N/A</span>
                        )}
                      </td>

                      <td className="p-6 flex gap-3 justify-end">
                        <button onClick={() => openEditModal(med)} className="text-emerald-500 hover:bg-emerald-50 p-2 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(med.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Add / Edit Modal (Remains the same) */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
              <div className="bg-white p-8 rounded-3xl w-full max-w-md animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-[#1c4d79]">
                    {modalMode === "add" ? "Add New Medication" : "Edit Medication"}
                  </h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500"><X /></button>
                </div>

                <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Dosage</label>
                    <input type="text" value={formData.dosage} onChange={(e) => setFormData({...formData, dosage: e.target.value})} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Start Date</label>
                      <input type="date" value={formData.start_date} onChange={(e) => setFormData({...formData, start_date: e.target.value})} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">End Date (Optional)</label>
                      <input type="date" min={formData.start_date} value={formData.end_date} onChange={(e) => setFormData({...formData, end_date: e.target.value})} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" />
                    </div>
                  </div>

                  {formData.end_date && (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                      <label className="block text-xs font-bold text-red-500 uppercase mb-1">Stop Reason (Required)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Course Finished" 
                        value={formData.stop_reason} 
                        onChange={(e) => setFormData({...formData, stop_reason: e.target.value})} 
                        className="w-full p-3 border border-red-200 rounded-xl outline-none focus:border-red-500 bg-red-50/50" 
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1 mt-2">Frequency (per day)</label>
                    <input type="number" min="1" value={formData.frequency} onChange={(e) => handleFrequencyChange(e.target.value)} className="w-full p-3 border rounded-xl outline-none focus:border-[#1e73be]" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {scheduledTimes.map((time, i) => (
                      <input key={i} type="time" value={time} onChange={(e) => {
                        const newT = [...scheduledTimes]; newT[i] = e.target.value; setScheduledTimes(newT);
                      }} className="p-2 border rounded-lg outline-none focus:border-[#1e73be]" />
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || (formData.end_date && !formData.stop_reason)}
                  className="w-full bg-[#10b981] text-white py-3.5 rounded-xl font-bold hover:bg-[#059669] transition-all flex justify-center items-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : "Confirm & Save"}
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Medication;