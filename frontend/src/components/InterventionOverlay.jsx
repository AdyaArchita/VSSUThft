import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Wind, Sparkles, Music } from 'lucide-react';

const jokes = [
  "Why did the student eat his homework? Because the teacher said it was a piece of cake!",
  "My Bio-Digital Twin is so smart, it just asked me for a raise.",
  "I told my computer I needed a break, and now it won't stop sending me KitKats.",
  "Why don't scientists trust atoms? Because they make up everything!"
];

const InterventionOverlay = ({ isOpen, onClose }) => {
  const [joke, setJoke] = useState("");
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setJoke(jokes[Math.floor(Math.random() * jokes.length)]);
    const cycle = async () => {
      setStep(0); await new Promise(r => setTimeout(r, 4000));
      setStep(1); await new Promise(r => setTimeout(r, 7000));
      setStep(2); await new Promise(r => setTimeout(r, 8000));
      if (isOpen) cycle();
    };
    cycle();
  }, [isOpen]);

  if (!isOpen) return null;

  const stepDetails = [
    { text: "Inhale Deeply", color: "text-blue-500", scale: 1.4 },
    { text: "Hold", color: "text-purple-500", scale: 1.4 },
    { text: "Exhale Slowly", color: "text-teal-500", scale: 1.0 }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
    >
      <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] p-6 md:p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors">
          <X size={28} />
        </button>

        <div className="text-center">
          <header className="mb-6 md:mb-10">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Wind size={32} />
            </div>
            <h2 className="text-2xl md:text-3xl font-black italic">Zen Mode Active</h2>
            <p className="text-slate-500 text-sm md:text-base font-medium">Resetting Equilibrium</p>
          </header>

          {/* BREATHING PACER */}
          <div className="relative h-48 md:h-64 flex items-center justify-center mb-8 bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden">
             <motion.div 
                animate={{ scale: stepDetails[step].scale, opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: step === 1 ? 7 : step === 0 ? 4 : 8, ease: "easeInOut" }}
                className={`absolute w-32 h-32 rounded-full blur-3xl ${step === 0 ? 'bg-blue-400' : step === 1 ? 'bg-purple-400' : 'bg-teal-400'}`}
             />
             <div className="relative z-10 text-center">
                <AnimatePresence mode="wait">
                  <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`text-xl md:text-3xl font-black uppercase italic ${stepDetails[step].color}`}>
                    {stepDetails[step].text}
                  </motion.div>
                </AnimatePresence>
                <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">4-7-8 Resilience Pacer</p>
             </div>
          </div>

          {/* BALANCED MODULES: Stacks on mobile, side-by-side on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50/50 p-6 md:p-8 rounded-[2rem] border border-blue-100 text-left flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4 text-blue-400">
                <Sparkles size={20} />
                <span className="text-xs font-black uppercase tracking-widest">Humor Break</span>
              </div>
              <p className="text-slate-700 text-sm md:text-lg font-bold italic leading-relaxed">"{joke}"</p>
            </div>

            <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 text-left flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4 text-slate-400">
                <Music size={20} />
                <span className="text-xs font-black uppercase tracking-widest">Lo-Fi Pulse</span>
              </div>
              <div className="rounded-xl overflow-hidden shadow-inner">
                <iframe 
                  width="100%" height="80" 
                  src="https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&controls=0&start=60" 
                  title="Zen" allow="autoplay" className="opacity-80"
                />
              </div>
            </div>
          </div>

          <button onClick={onClose} className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-sm tracking-[0.2em] shadow-xl hover:bg-blue-600 transition-all active:scale-95">
            I FEEL RESILIENT NOW
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default InterventionOverlay;