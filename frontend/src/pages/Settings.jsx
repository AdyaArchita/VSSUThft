import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Lock, ArrowLeft, Trash2, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const Settings = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 px-4 py-8 md:p-12 relative overflow-hidden">
      {/* Background Depth */}
      <div className="absolute top-[-5%] right-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-blue-600 mb-10 transition-all font-black uppercase text-[10px] tracking-widest">
          <ArrowLeft size={18} /> Back to Twin
        </Link>

        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 italic uppercase">Privacy</h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium italic">Decentralized Intelligence Settings</p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:gap-10">
          {/* FEDERATED LEARNING MODULE */}
          <section className="bg-white/70 backdrop-blur-2xl rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-12 shadow-2xl border border-white">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Cpu size={32} /></div>
              <div>
                <h3 className="font-black text-xl md:text-2xl italic tracking-tight uppercase">Local Federated Learning</h3>
                <p className="text-slate-500 text-sm mt-1">Gradients are calculated locally; data never leaves.</p>
              </div>
            </div>

            {/* RESPONSIVE SHREDDER MODULE */}
            <div className="bg-red-50/50 border border-red-100 rounded-[2rem] p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-4">
                <Trash2 className="text-red-600" size={24} />
                <div className="text-left">
                  <h4 className="font-black text-red-900 text-xs uppercase">Ephemeral Mode</h4>
                  <p className="text-[10px] font-bold text-red-700/60 uppercase italic leading-none">Auto-shred telemetry every 24h</p>
                </div>
              </div>
              <div className="w-12 h-6 bg-red-500 rounded-full p-1 flex justify-end shadow-md cursor-pointer"><div className="w-4 h-4 bg-white rounded-full" /></div>
            </div>

            <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs tracking-[0.3em] hover:bg-blue-600 transition-all shadow-xl">
              RUN FEDERATED SYNC
            </button>
          </section>

          {/* SECURITY STATS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 flex items-center gap-5 shadow-sm">
              <Lock className="text-indigo-600" />
              <p className="font-black text-sm uppercase italic">AES-256 Encryption</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 flex items-center gap-5 shadow-sm">
              <Database className="text-green-600" />
              <p className="font-black text-sm uppercase italic">Zero-Knowledge Storage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;