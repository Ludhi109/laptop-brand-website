import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, BrainCircuit, Fan, Disc, Volume2, FlameKindling, Activity, Sparkles } from 'lucide-react';

const FEATURE_HIGHLIGHTS = [
  {
    id: 'ai-core',
    icon: BrainCircuit,
    title: 'AI Performance Core',
    description: 'Neural accelerators adapt computational speed to application tasks dynamically, maximizing frame rates and minimizing latencies.',
    accent: '#00f2fe'
  },
  {
    id: 'liquid-cool',
    icon: Fan,
    title: 'Vapor Chamber Cooling',
    description: 'Custom micro-channels combined with liquid metal conduct thermal energy rapidly, maintaining ice-cold decks under extreme pressure.',
    accent: '#7928ca'
  },
  {
    id: 'rgb-keyboard',
    icon: Sparkles,
    title: 'Full-Spectrum Emitters',
    description: 'Backlit key matrices programmed with custom RGB sequences to project rich, interactive fluid illumination patterns.',
    accent: '#ff0055'
  },
  {
    id: 'dolby-audio',
    icon: Volume2,
    title: 'Spatial Audio Arrays',
    description: 'Dual smart amp arrays calibrated with Dolby Atmos surround acoustics map sound objects directly around the physical space.',
    accent: '#00ff66'
  }
];

export default function Features() {
  const [aiBoostActive, setAiBoostActive] = useState(false);
  const [activeTab, setActiveTab] = useState('cooling');

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Header Info */}
      <div className="text-center mb-16 relative">
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron mb-4">
          Quantum <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-accent to-brand-purple">Features</span>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-2xl mx-auto font-light leading-relaxed">
          Engineered with proprietary mechanical composites, custom neural cores, and thermodynamic architectures that redefine what portable systems can accomplish.
        </p>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-purple/5 rounded-full blur-[90px] -z-10" />
      </div>

      {/* 1. FEATURES STAGGERED GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {FEATURE_HIGHLIGHTS.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glassmorphism-card p-6 rounded-xl relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Glowing corner line */}
              <div 
                className="absolute top-0 left-0 w-2 h-2 rounded-br transition-all duration-300"
                style={{ backgroundColor: feat.accent }}
              />

              <div>
                <Icon 
                  className="w-8 h-8 mb-6 transition-transform duration-500 group-hover:rotate-12"
                  style={{ color: feat.accent, filter: `drop-shadow(0 0 8px ${feat.accent}50)` }}
                />
                <h3 className="font-orbitron text-sm font-bold uppercase tracking-wider text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-light">
                  {feat.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between text-[8px] font-orbitron tracking-widest text-slate-600">
                <span>MODULE VER: 4.8</span>
                <span style={{ color: feat.accent }}>INTEGRATED</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 2. DEEP DIVE: INTERACTIVE AI HYPER-BOOST CHART ENGINE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        
        {/* Graph display */}
        <div className="glassmorphism p-8 rounded-xl border border-white/10 relative overflow-hidden flex flex-col gap-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none" />

          {/* Heading */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-brand-blue shadow-glow-blue animate-pulse" />
              <span className="font-orbitron text-xs font-bold text-white tracking-widest">
                AI COGNITIVE GRAPH BOOST
              </span>
            </div>
            <span className="font-orbitron text-[9px] text-slate-500">REALTIME MODEL INDEX</span>
          </div>

          {/* FPS Gauge display */}
          <div className="flex flex-col gap-4 py-6">
            <div className="flex items-end justify-between font-orbitron">
              <span className="text-xs text-slate-400">FRAME VELOCITY:</span>
              <span className={`text-4xl font-black ${aiBoostActive ? 'text-brand-blue' : 'text-slate-400'} transition-colors`}>
                {aiBoostActive ? '280 FPS' : '120 FPS'}
              </span>
            </div>

            {/* Performance line comparison bar */}
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-orbitron text-slate-500">SYSTEM STABILITY MATRIX</span>
              <div className="w-full h-8 bg-white/5 rounded relative overflow-hidden border border-white/5">
                <motion.div
                  animate={{ width: aiBoostActive ? '94%' : '52%' }}
                  className="h-full bg-gradient-to-r from-brand-blue to-brand-purple opacity-75"
                  transition={{ duration: 0.8 }}
                />
                <span className="absolute inset-0 flex items-center justify-center font-orbitron text-[9px] text-white font-bold tracking-widest">
                  {aiBoostActive ? 'STABILITY: 94% (OVERCLOCK ACTIVE)' : 'STABILITY: 99% (STANDARD MODE)'}
                </span>
              </div>
            </div>
          </div>

          {/* Trigger button */}
          <button
            onClick={() => setAiBoostActive(!aiBoostActive)}
            className={`w-full py-4 rounded-md font-orbitron text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
              aiBoostActive 
                ? 'bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple border border-brand-purple/50'
                : 'bg-white/5 hover:bg-white/10 text-brand-blue border border-brand-blue/30 hover:shadow-glow-blue'
            }`}
          >
            {aiBoostActive ? 'DEACTIVATE HYPER-BOOST' : 'ACTIVATE AI HYPER-BOOST'}
          </button>
        </div>

        {/* Text descriptions */}
        <div className="flex flex-col gap-6 text-left">
          <span className="font-orbitron text-[10px] tracking-[0.3em] text-brand-blue font-bold uppercase">
            COMPUTE ENGINE CO-PROCESSOR
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase font-orbitron text-white">
            Cognitive Hyper-Computing
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            Our proprietary Aetheris AI Chip dynamically reconstructs rendering sequences frame by frame. When you toggle Hyper-Boost, the neural core reroutes power lanes from silent channels straight into active registers, granting up to 2.3x graphic processing bandwidth.
          </p>
          <div className="flex flex-col gap-3 font-orbitron text-xs font-bold text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span>DYNAMIC VOLTAGE REGULATION</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span>NEURAL FRAME GENERATION</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span>HYPER-THREAD DISPATCHING</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. SCI-FI COOLING DETAILS PARALLAX INTERFACE */}
      <div className="glassmorphism p-8 rounded-xl border border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="flex flex-col gap-6 text-left">
          <span className="font-orbitron text-[10px] tracking-[0.3em] text-brand-purple font-bold uppercase">
            THERMALS SYSTEMS
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase font-orbitron text-white">
            Ultra Cooling Hinge
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            As you hinge open the laptop display, the keyboard deck elevates by 4.5 degrees. This geometric opening reveals secondary vent inlets, expanding air circulation throughput by 32% while cooling the mechanical mechanical switches beneath.
          </p>
          <div className="flex items-center gap-4 bg-brand-black/50 p-4 rounded border border-white/5 font-orbitron text-xs">
            <Fan className="w-5 h-5 text-brand-purple animate-spin" />
            <div className="flex flex-col">
              <span className="text-slate-500 font-bold">VAPOR FAN VELOCITY</span>
              <span className="text-white font-bold tracking-wider">5200 RPM STATUS: COLD</span>
            </div>
          </div>
        </div>

        {/* Diagnostic Visualizer */}
        <div className="flex flex-col gap-4 bg-black/40 rounded-lg p-6 border border-white/5 font-orbitron text-xs">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2 text-slate-500">
            <span>DIAGNOSTIC GRAPH</span>
            <span>CHAMBER FLOWRATIO</span>
          </div>
          
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px]">
              <span>CPU JUNCTION TEMP:</span>
              <span className="text-brand-purple font-bold">42°C</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
              <div className="w-[42%] h-full bg-brand-purple" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px]">
              <span>GPU CORE JUNCTION:</span>
              <span className="text-brand-blue font-bold">39°C</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
              <div className="w-[39%] h-full bg-brand-blue" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px]">
              <span>LIQUID COMPOSITE VISCOSITY:</span>
              <span className="text-emerald-400 font-bold">OPTIMAL (100%)</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
              <div className="w-full h-full bg-emerald-400" />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
