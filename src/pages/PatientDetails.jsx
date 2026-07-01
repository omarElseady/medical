import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import VitalsChart from "../components/charts/VitalsChart";
import api from "../api/axiosInstance";

const PatientDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const patientFromDashboard = location.state?.patient;
  
  const [patientData, setPatientData] = useState(null);
  const [vitalsList, setVitalsList] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [vitalsLoading, setVitalsLoading] = useState(false);
  
  // 🔥 تم تغيير الـ Default إلى 24h
  const [timeRange, setTimeRange] = useState('24h'); 
  
  const [timelineList, setTimelineList] = useState([]);
  const [timelineLoading, setTimelineLoading] = useState(false);
  const [timelinePage, setTimelinePage] = useState(1);
  const [hasMoreTimeline, setHasMoreTimeline] = useState(false); 
  const [loadingMore, setLoadingMore] = useState(false); 

  useEffect(() => {
    if (!patientFromDashboard?.id) {
      navigate('/dashboard');
      return;
    }
    const fetchPatientInfo = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/doctor/patients/${patientFromDashboard.id}`);
        setPatientData(response.data.data);
      } catch (error) {
        console.error("Error fetching patient details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPatientInfo();
  }, [patientFromDashboard, navigate]);

  useEffect(() => {
    if (!patientFromDashboard?.id) return;
    const fetchPatientVitals = async () => {
      try {
        setVitalsLoading(true);
        const response = await api.get(`/doctor/patients/${patientFromDashboard.id}/vitals-history`, {
          params: { period: timeRange }
        });
        setVitalsList(response.data.data || []);
      } catch (error) {
        console.error("Error fetching vitals data:", error);
        setVitalsList([]); 
      } finally {
        setVitalsLoading(false);
      }
    };
    fetchPatientVitals();
  }, [timeRange, patientFromDashboard]);

  const fetchTimeline = async (pageNumber = 1) => {
    try {
      if (pageNumber === 1) setTimelineLoading(true);
      else setLoadingMore(true);

      const response = await api.get(`/doctor/patients/${patientFromDashboard.id}/timeline`, {
        params: { page: pageNumber, per_page: 5 } 
      });

      const newEvents = response.data.data || [];
      const paginationInfo = response.data.pagination;

      if (pageNumber === 1) setTimelineList(newEvents);
      else setTimelineList(prev => [...prev, ...newEvents]);

      if (paginationInfo) setHasMoreTimeline(paginationInfo.current_page < paginationInfo.last_page);
      setTimelinePage(pageNumber); 
    } catch (error) {
      console.error("Error fetching timeline:", error);
    } finally {
      setTimelineLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    if (patientFromDashboard?.id) fetchTimeline(1);
  }, [patientFromDashboard]);

  const handleLoadMoreTimeline = () => {
    if (!loadingMore && hasMoreTimeline) fetchTimeline(timelinePage + 1);
  };

  const getAverage = (key) => {
    if (!vitalsList || vitalsList.length === 0) return "0";
    const validPoints = vitalsList.filter(item => item[key] !== null && item[key] !== undefined);
    if (validPoints.length === 0) return "N/A";
    const sum = validPoints.reduce((acc, curr) => acc + parseFloat(curr[key]), 0);
    return (sum / validPoints.length).toFixed(key === 'temperature' ? 1 : 0);
  };

  const getAverageBP = () => {
    if (!vitalsList || vitalsList.length === 0) return "N/A";
    const validPoints = vitalsList.filter(item => item.blood_pressure);
    if (validPoints.length === 0) return "N/A";
    let sysSum = 0; let diaSum = 0;
    validPoints.forEach(item => {
      const [sys, dia] = item.blood_pressure.split('/');
      sysSum += parseInt(sys, 10);
      diaSum += parseInt(dia, 10);
    });
    return `${Math.round(sysSum / validPoints.length)}/${Math.round(diaSum / validPoints.length)}`;
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "Unknown Date";
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const getTimelineStyle = (type) => {
    if (type === 'alert') return { bg: 'bg-rose-500', icon: '⚠️' }; 
    if (type === 'medication') return { bg: 'bg-[#12b4c1]', icon: '💊' }; 
    if (type === 'note') return { bg: 'bg-[#f59e0b]', icon: '📝' }; 
    return { bg: 'bg-[#1e73be]', icon: '📌' }; 
  };

  if (loading) return <div className="h-screen flex items-center justify-center text-[#1e73be] font-bold text-xl">Loading Patient Records... 🩺</div>;
  if (!patientData) return <div className="h-screen flex items-center justify-center text-red-500 font-bold text-xl">Patient Not Found ❌</div>;

  return (
    <div className="flex bg-[#f8fafc] h-screen overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="p-8 flex-1 overflow-y-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-8 mb-8"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#1e73be] to-[#3b82f6] flex items-center justify-center text-white text-4xl font-black shadow-lg shadow-blue-500/20 uppercase">
              {patientData.name ? patientData.name.charAt(0) : "P"}
            </div>
            <div>
              <h2 className="text-3xl font-black text-[#1c4d79] capitalize mb-1">{patientData.name}</h2>
              <p className="text-sm text-gray-400 font-bold tracking-wider uppercase mb-5">{patientData.email}</p>
              <div className="flex gap-6">
                <div className="text-center bg-gray-50 px-4 py-2 rounded-xl">
                  <span className="block text-[10px] font-black text-gray-400 uppercase">Age</span>
                  <span className="text-lg font-black text-[#1e73be]">{patientData.age ? `${patientData.age}y` : "N/A"}</span>
                </div>
                <div className="text-center bg-gray-50 px-4 py-2 rounded-xl">
                  <span className="block text-[10px] font-black text-gray-400 uppercase">Height</span>
                  <span className="text-lg font-black text-[#10b981]">{patientData.height ? `${patientData.height}cm` : "N/A"}</span>
                </div>
                <div className="text-center bg-gray-50 px-4 py-2 rounded-xl">
                  <span className="block text-[10px] font-black text-gray-400 uppercase">Weight</span>
                  <span className="text-lg font-black text-[#8b5cf6]">{patientData.weight ? `${patientData.weight}kg` : "N/A"}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 xl:grid-cols-5 gap-6 mb-10">
            {[
              { label: 'Heart Rate', val: getAverage('heart_rate'), unit: 'bpm', color: 'text-[#ef4444]', icon: '❤️' },
              { label: 'Blood Pressure', val: getAverageBP(), unit: 'mmHg', color: 'text-[#8b5cf6]', icon: '🩸' },
              { label: 'Oxygen Level', val: getAverage('oxygen_level'), unit: '%', color: 'text-[#10b981]', icon: '💧' },
              { label: 'Temperature', val: getAverage('temperature'), unit: '°C', color: 'text-[#f59e0b]', icon: '🌡️' },
              { label: 'HRV (RMSSD)', val: getAverage('hrv_rmssd'), unit: 'ms', color: 'text-[#3b82f6]', icon: '📉' }
            ].map((item, i) => (
              <motion.div 
                key={i} whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col items-center justify-center text-center transition-all"
              >
                <div className="text-2xl mb-2 opacity-80">{item.icon}</div>
                <h2 className={`text-4xl font-black ${item.color} mb-1`}>{item.val}</h2>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.label}</p>
                <span className="text-[10px] font-bold text-gray-300 mt-1">{item.unit}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            
            {/* 🔥 تم تمرير timeRange={timeRange} للرسومات عشان محور السينات يظبط */}
            <div className="bg-white p-6 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-[15px] font-black text-[#1c4d79]">
                  Heart Rate <span className="text-gray-400 font-bold text-xs ml-1">(bpm)</span>
                </h4>
                <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="bg-white border border-gray-200 text-gray-600 text-xs font-bold rounded-lg px-3 py-1.5 outline-none focus:border-blue-400 shadow-sm cursor-pointer">
                  <option value="24h">24h</option><option value="7d">7d</option><option value="30d">30d</option>
                </select>
              </div>
              {vitalsLoading ? <div className="h-56 flex items-center justify-center text-gray-400 animate-pulse">Loading...</div> : 
              <VitalsChart data={vitalsList} dataKey="heart_rate" color="#ef4444" unit="bpm" timeRange={timeRange} />}
            </div>

            <div className="bg-white p-6 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-[15px] font-black text-[#1c4d79]">
                  Oxygen Level <span className="text-gray-400 font-bold text-xs ml-1">(%)</span>
                </h4>
                <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="bg-white border border-gray-200 text-gray-600 text-xs font-bold rounded-lg px-3 py-1.5 outline-none focus:border-blue-400 shadow-sm cursor-pointer">
                  <option value="24h">24h</option><option value="7d">7d</option><option value="30d">30d</option>
                </select>
              </div>
              {vitalsLoading ? <div className="h-56 flex items-center justify-center text-gray-400 animate-pulse">Loading...</div> : 
              <VitalsChart data={vitalsList} dataKey="oxygen_level" color="#10b981" unit="%" timeRange={timeRange} />}
            </div>

            <div className="bg-white p-6 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-[15px] font-black text-[#1c4d79]">
                  Temperature <span className="text-gray-400 font-bold text-xs ml-1">(°C)</span>
                </h4>
                <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="bg-white border border-gray-200 text-gray-600 text-xs font-bold rounded-lg px-3 py-1.5 outline-none focus:border-blue-400 shadow-sm cursor-pointer">
                  <option value="24h">24h</option><option value="7d">7d</option><option value="30d">30d</option>
                </select>
              </div>
              {vitalsLoading ? <div className="h-56 flex items-center justify-center text-gray-400 animate-pulse">Loading...</div> : 
              <VitalsChart data={vitalsList} dataKey="temperature" color="#3b82f6" unit="°C" timeRange={timeRange} />}
            </div>

            <div className="bg-white p-6 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-[15px] font-black text-[#1c4d79]">
                  HRV (RMSSD) <span className="text-gray-400 font-bold text-xs ml-1">(ms)</span>
                </h4>
                <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="bg-white border border-gray-200 text-gray-600 text-xs font-bold rounded-lg px-3 py-1.5 outline-none focus:border-blue-400 shadow-sm cursor-pointer">
                  <option value="24h">24h</option><option value="7d">7d</option><option value="30d">30d</option>
                </select>
              </div>
              {vitalsLoading ? <div className="h-56 flex items-center justify-center text-gray-400 animate-pulse">Loading...</div> : 
              <VitalsChart data={vitalsList} dataKey="hrv_rmssd" color="#8b5cf6" unit="ms" timeRange={timeRange} />}
            </div>

          </div>

          <h3 className="text-xl font-bold text-[#1c4d79] mb-6">Activity Timeline</h3>
          <div className="flex flex-col gap-4 mb-10">
            {timelineLoading ? (
              <div className="text-center py-6 text-gray-400 animate-pulse font-medium">Loading timeline... ⏳</div>
            ) : timelineList.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-400 shadow-sm">
                <span className="text-3xl mb-2">📭</span>
                <p className="text-sm font-bold uppercase tracking-wider">No recent activity found</p>
              </div>
            ) : (
              <>
                {timelineList.map((item, index) => {
                  const { bg, icon } = getTimelineStyle(item.type);
                  return (
                    <div key={index} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-4 transition-transform hover:shadow-md">
                      <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-xl text-white shadow-sm ${bg}`}>
                        {icon}
                      </div>
                      <div className="flex-1 mt-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-black text-[15px] text-[#1c4d79] leading-tight">{item.title}</h4>
                          <span className="text-xs text-gray-400 font-bold ml-4 whitespace-nowrap">{formatDateTime(item.date)}</span>
                        </div>
                        {item.description && (
                          <p className="text-sm text-gray-500 mt-1 font-medium">{item.description}</p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {hasMoreTimeline && (
                  <button 
                    onClick={handleLoadMoreTimeline} disabled={loadingMore}
                    className="mt-2 py-3 px-6 bg-white border border-gray-200 text-[#1e73be] rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loadingMore ? "Loading More..." : "Load More Events"}
                  </button>
                )}
              </>
            )}
          </div>

        </main>
      </div>
    </div>
  );
};

export default PatientDetails;