import React from 'react';

const DataSimulator = ({ onUpdate }) => {
  return (
    <div className="glass-panel p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group">
      {/* Subtle decorative glow inside the card */}
      <div className="absolute -top-10 -left-10 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
      
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
        Demo Simulation Engine
      </h4>

      <div className="space-y-8">
        {/* Sleep Quality Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Sleep Quality (HRV Proxy)</label>
            <span className="text-[10px] font-mono bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md">Real-time</span>
          </div>
          <input 
            type="range" min="1" max="10" step="0.5"
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" 
            onChange={(e) => onUpdate('sleep', parseFloat(e.target.value))} 
          />
        </div>

        {/* Digital Velocity Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Digital Velocity ($\Delta$)</label>
            <span className="text-[10px] font-mono bg-orange-50 text-orange-600 px-2 py-0.5 rounded-md">Behavioral</span>
          </div>
          <input 
            type="range" min="1" max="50"
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500" 
            onChange={(e) => onUpdate('velocity', parseFloat(e.target.value))} 
          />
          <p className="text-[9px] text-slate-400 leading-relaxed italic mt-2">
            Simulates rapid app-switching and task-fragmentation triggers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataSimulator;