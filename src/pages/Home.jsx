import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Shield, Zap, Sparkles, Cpu, Activity, Award } from 'lucide-react';
import Laptop3D from '../components/Laptop3D';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden pt-20">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative h-[calc(100vh-80px)] min-h-[600px] flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto px-6 z-10">
        
        {/* Left Side Info / Call to Actions */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left gap-6 py-10 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 w-fit"
          >
            <Sparkles className="w-4 h-4 text-brand-blue animate-pulse" />
            <span className="font-orbitron text-[10px] tracking-[0.2em] text-brand-blue font-bold uppercase">
              NEXT-GEN QUANTUM COMPUTING
            </span>
          </motion.div>

          <div className="relative">
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white font-orbitron"
            >
              Power Beyond <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-accent to-brand-purple">
                Limits
              </span>
            </motion.h1>
            {/* Absolute volumetric spotlight glare behind heading */}
            <div className="absolute top-0 left-0 w-48 h-48 bg-brand-blue/10 rounded-full blur-[80px] -z-10" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 text-sm md:text-base max-w-lg leading-relaxed font-light"
          >
            Unveiling the AETHERIS Apex. Engineered with liquid-metal thermal conduits, hyper-conductive fiber matrices, and artificial intelligence cores that reconstruct computing performance in real-time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            <NavLink
              to="/models"
              className="px-8 py-3.5 bg-gradient-to-r from-brand-blue to-brand-accent hover:from-brand-accent hover:to-brand-blue text-brand-black font-orbitron text-xs font-black tracking-widest rounded-md hover:shadow-glow-blue hover:scale-105 transition-all duration-300 uppercase"
            >
              Explore Models
            </NavLink>
            <NavLink
              to="/pricing"
              className="px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white font-orbitron text-xs font-semibold tracking-widest border border-white/10 rounded-md hover:border-brand-blue/40 transition-all duration-300 uppercase"
            >
              Buy Now
            </NavLink>
          </motion.div>
        </div>

        {/* Right Side: Floating Procedural 3D Laptop */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="w-full lg:w-1/2 h-[400px] lg:h-[550px] relative flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Subtle grid backdrop for the 3D model */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent to-brand-black pointer-events-none z-10" />
          <Laptop3D foldAngle={112} rgbColor="#00f2fe" autoRotate={true} rotationSpeed={0.3} interactive={true} />
        </motion.div>

      </section>

      {/* 2. SPECIFICATION TEASER SECTION (Dashboard elements) */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 z-10">
        
        {/* Horizontal engineering divider */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-[1px] flex-grow bg-gradient-to-r from-brand-blue/30 to-transparent" />
          <span className="font-orbitron text-[10px] tracking-[0.4em] text-slate-500 font-bold uppercase">
            AETHERIS ARCHITECTURE CORE
          </span>
          <div className="h-[1px] flex-grow bg-gradient-to-l from-brand-blue/30 to-transparent" />
        </div>

        {/* Teaser stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="glassmorphism-card p-8 rounded-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full blur-2xl group-hover:bg-brand-blue/10 transition-colors" />
            <Cpu className="w-8 h-8 text-brand-blue mb-6 shadow-glow-blue" />
            <h3 className="text-xl font-bold uppercase mb-2 font-orbitron">5.2 GHz AI Chip</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Equipped with a neural compute core that executes trillions of calculations per millisecond.
            </p>
            <div className="mt-6 flex items-center justify-between text-[10px] font-orbitron tracking-widest text-slate-500">
              <span>MODEL: CHIP-X9</span>
              <span className="text-brand-blue">OVERCLOCKED</span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glassmorphism-card p-8 rounded-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full blur-2xl group-hover:bg-brand-purple/10 transition-colors" />
            <Activity className="w-8 h-8 text-brand-purple mb-6 shadow-glow-purple" />
            <h3 className="text-xl font-bold uppercase mb-2 font-orbitron">Liquid Thermal</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Vapor chambers integrated with high-conductivity liquid metal reduce operating temps by 18°C.
            </p>
            <div className="mt-6 flex items-center justify-between text-[10px] font-orbitron tracking-widest text-slate-500">
              <span>FLOWRATE: 3.2L/M</span>
              <span className="text-brand-purple">OPTIMAL</span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glassmorphism-card p-8 rounded-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full blur-2xl group-hover:bg-brand-blue/10 transition-colors" />
            <Award className="w-8 h-8 text-brand-blue mb-6 shadow-glow-blue" />
            <h3 className="text-xl font-bold uppercase mb-2 font-orbitron">360Hz Liquid Retina</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Zero ghosting. Infinite contrast. Ultra-high refresh display calibrated for peak visual precision.
            </p>
            <div className="mt-6 flex items-center justify-between text-[10px] font-orbitron tracking-widest text-slate-500">
              <span>COLOR: 100% DCI-P3</span>
              <span className="text-brand-blue">CALIBRATED</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. SCI-FI PRODUCER PULLQUOTE */}
      <section className="relative py-24 z-10 bg-brand-black/40 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          <Zap className="w-6 h-6 text-brand-blue animate-bounce" />
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase font-orbitron leading-snug tracking-wider">
            "THE BOUNDARY BETWEEN MATHEMATICS AND REALITY HAS CEASED TO EXIST."
          </h2>
          <p className="text-slate-500 font-orbitron text-xs tracking-[0.3em] uppercase">
            - AETHERIS DESIGN LABS
          </p>
        </div>
      </section>

    </div>
  );
}
