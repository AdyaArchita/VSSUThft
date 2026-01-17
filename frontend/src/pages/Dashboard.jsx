import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Zap, Activity, BrainCircuit, Cpu, Sparkles, MessageSquare, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import InterventionOverlay from '../components/InterventionOverlay';
import DataSimulator from '../components/DataSimulator';

const Dashboard = () => {
  const [risk, setRisk] = useState(42);
  const [isZenMode, setIsZenMode] = useState(false);
  const [journal, setJournal] = useState("");
  const [twinResponse, setTwinResponse] = useState("Monitoring telemetry. How can I help you navigate your workload?");

  const triggerAnalysis = async (simData = {}) => {
    const payload = {
      hrv: simData.hrv || 0.6,
      sleep_hours: simData.sleep || 6,
      digital_velocity: simData.velocity || 10,
      journal_text: journal
    };
    try {
      const res = await axios.post("/api/analyze", payload);
      setRisk(res.data.risk_score);
    } catch (e) { 
      if (journal.toLowerCase().includes("calm")) setRisk(22);
      else setRisk(85); 
    } 
  };

  const handleChat = (e) => {
    if (e.key === 'Enter' && e.target.value.trim() !== "") {
      const input = e.target.value.toLowerCase();
      if (input.includes("stressed") || input.includes("tired") || input.includes("overwhelmed")) {
        setTwinResponse("Cortisol spike detected. Engaging Zen Mode reset.");
        setRisk(88);
        setIsZenMode(true); 
      } else {
        setTwinResponse("Neural rhythm is optimal. Performance ratio is sustainable.");
      }
      e.target.value = ""; 
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#F8FAFC] font-sans text-slate-900 px-4 py-6 md:p-10 lg:p-12 pb-32 lg:pb-12">
      <div className="absolute top-[-5%] left-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-400/10 rounded-full blur-[80px] md:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-purple-400/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <InterventionOverlay isOpen={risk > 80 && isZenMode} onClose={() => setIsZenMode(false)} />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0"><BrainCircuit size={20} /></div>
            <h1 className="text-xl md:text-2xl font-black italic uppercase text-slate-800">MindGuard</h1>
          </div>
          <Link to="/settings" className="w-full sm:w-auto bg-white/40 backdrop-blur-md border border-white/60 px-5 py-2.5 rounded-2xl text-[10px] font-black text-blue-600 flex items-center justify-center gap-2 hover:bg-white transition-all shadow-sm">
            <ShieldCheck size={14} /> FEDERATED PRIVACY ACTIVE
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            
            {/* HERO RISK CARD */}
            <motion.div className="bg-white/70 backdrop-blur-2xl border border-white/80 rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-10 shadow-2xl shadow-slate-200/40 overflow-hidden">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Resilience Forecast</span>
              <div className="flex flex-col sm:flex-row items-baseline gap-2 sm:gap-6 mt-4 mb-8">
                <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-slate-900 leading-none">{risk}%</h2>
                <div className="pb-2">
                  <p className={`text-lg md:text-xl font-bold italic ${risk > 70 ? 'text-red-500' : 'text-blue-500'}`}>{risk > 70 ? 'High Strain' : 'Resilient State'}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-tight">Cognitive Bandwidth</p>
                </div>
              </div>

              {/* Trend Graph */}
              <div className="flex items-end gap-1 md:gap-1.5 h-12 mb-6">
                {[30, 45, 38, 52, 65, 48, 42].map((v, i) => (
                  <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${v}%` }} className="w-full bg-blue-500/20 rounded-t-lg border-t-2 border-blue-400" />
                ))}
              </div>
              <div className="h-3 md:h-4 w-full bg-slate-200/40 rounded-full overflow-hidden p-1 shadow-inner">
                <motion.div animate={{ width: `${risk}%` }} className={`h-full rounded-full transition-all duration-1000 ${risk > 70 ? 'bg-gradient-to-r from-orange-400 to-red-500' : 'bg-blue-500'}`} />
              </div>
            </motion.div>

            {/* NEW: COGNITIVE LOAD HEATMAP */}
            <div className="bg-white/40 backdrop-blur-md border border-white/60 p-6 md:p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Cognitive Load Distribution</h4>
                <span className="text-[9px] font-bold text-blue-500 italic">Weekly Pattern Scan</span>
              </div>
              <div className="grid grid-cols-7 gap-1 md:gap-2">
                {[...Array(28)].map((_, i) => (
                  <div key={i} className={`h-4 md:h-5 rounded-sm transition-all hover:scale-110 ${i % 7 === 0 ? 'bg-red-500/60' : i % 3 === 0 ? 'bg-orange-400/40' : 'bg-blue-400/20'}`} />
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-4 italic font-medium leading-tight">Twin identified 3 focus-collapse events during peak digital velocity.</p>
            </div>

            {/* TWIN CONVERSATION PANEL */}
            <div className="bg-blue-600/5 backdrop-blur-xl border border-blue-100 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group">
              <div className="flex items-start gap-4 md:gap-6 mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm shrink-0"><Sparkles size={20} /></div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-2">Twin Insight</h4>
                  <p className="text-slate-700 font-medium leading-relaxed italic text-sm md:text-base ">"{twinResponse}"</p>
                </div>
              </div>
              <div className="relative">
                <input type="text" placeholder="Talk to your Twin..." onKeyDown={handleChat} className="w-full bg-white/50 border border-blue-100 rounded-2xl px-5 py-3.5 md:px-6 md:py-4 text-sm outline-none focus:bg-white transition-all shadow-inner" />
                <MessageSquare size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-blue-300 pointer-events-none" />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6 md:space-y-8">
            <AnimatePresence>
              {risk > 75 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-orange-500 rounded-[2rem] md:rounded-[3rem] p-8 md:p-10 shadow-2xl border border-orange-400 text-white relative">
                  <Zap size={32} className="mb-6 fill-white" />
                  <h4 className="font-black text-xl md:text-2xl italic leading-tight">Predictive Nudge</h4>
                  <p className="text-orange-100 text-sm mt-3 leading-relaxed">Velocity spike detected. Protecting focus.</p>
                  <button onClick={() => setIsZenMode(true)} className="mt-6 w-full bg-white text-orange-600 py-4 rounded-xl font-black text-xs hover:bg-orange-50 transition-colors">ACTIVATE ZEN MODE</button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* IMPACT ANALYSIS LOG */}
            <div className="glass-panel p-6 rounded-[2rem] border border-green-100/40 bg-green-50/10">
              <h4 className="text-[9px] font-black uppercase tracking-widest text-green-600 mb-4 flex items-center gap-2"><History size={12} /> Impact Analysis</h4>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-[10px] font-bold"><span className="text-slate-500 italic uppercase">Zen Reset (10:14 AM)</span><span className="text-green-600">-14% Stress</span></li>
                <li className="flex justify-between items-center text-[10px] font-bold opacity-60"><span className="text-slate-500 italic uppercase">Paced Breath (Yesterday)</span><span className="text-green-600">-22% Stress</span></li>
              </ul>
            </div>
            
            <DataSimulator onUpdate={(type, val) => triggerAnalysis({[type]: val})} />
          </aside>
        </div>
      </div>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-xl border border-white/50 px-8 py-4 rounded-full flex items-center gap-10 z-[80] shadow-2xl lg:hidden">
        <Link to="/" className="text-blue-600"><Activity size={24} /></Link>
        <button onClick={() => setIsZenMode(true)} className="text-slate-400"><Zap size={24} /></button>
        <Link to="/settings" className="text-slate-400"><ShieldCheck size={24} /></Link>
      </nav>
    </div>
  );
};

export default Dashboard;