import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, ShieldCheck, Fingerprint } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';

const App = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Establishing Secure Neural Link...",
    "Scanning Passive Telemetry (HRV/Sleep)...",
    "Encrypting Local Federated Buffer...",
    "Bio-Digital Twin Synchronized."
  ];

  // Simulation of the "Initialization" phase to calm the user
  useEffect(() => {
    if (!isInitialized) {
      const interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < loadingMessages.length - 1) return prev + 1;
          clearInterval(interval);
          return prev;
        });
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [isInitialized]);

  // ONBOARDING SCREEN: Replaces a boring login page
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans overflow-hidden">
        {/* Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        
        <div className="max-w-md w-full text-center relative z-10">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-10 inline-block p-6 bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl"
          >
            <BrainCircuit size={60} className="text-blue-500 animate-pulse" />
          </motion.div>

          <h1 className="text-white text-4xl font-black italic tracking-tighter mb-4 uppercase">
            MindGuard
          </h1>
          
          <div className="space-y-2 mb-12 h-12">
            <AnimatePresence mode="wait">
              <motion.p 
                key={loadingStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-blue-400 font-mono text-xs tracking-widest uppercase"
              >
                {loadingMessages[loadingStep]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsInitialized(true)}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-sm tracking-[0.2em] shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-3"
          >
            <Fingerprint size={20} />
            AUTHORIZE TWIN ACCESS
          </motion.button>

          <p className="mt-8 text-slate-500 text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-2">
            <ShieldCheck size={12} /> Privacy-First Architecture
          </p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          {/* Redirect any unknown paths to Dashboard */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;