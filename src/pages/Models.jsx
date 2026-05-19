import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Shield, Cpu, Monitor, MemoryStick, HardDrive, DollarSign, ArrowRight, ArrowRightLeft } from 'lucide-react';

const MODELS_DATA = [
  {
    id: 'rx-gaming',
    name: 'Aetheris RX - Legionnaire',
    series: 'Gaming Edition',
    description: 'Engineered for absolute hardware dominance. High refresh rate panel, liquid cooling, and full-spectrum RGB matrix.',
    price: '$3,599',
    cpu: 'Intel Core i9-14900HX (24 Cores)',
    gpu: 'NVIDIA GeForce RTX 5090 (16GB)',
    ram: '64GB DDR5 5600MHz',
    storage: '2TB NVMe PCIe 5.0 SSD',
    display: '18" QHD+ 360Hz Liquid Nebula',
    weight: '2.4 kg',
    accentColor: '#00f2fe',
    badge: 'MAX PERFORMANCE'
  },
  {
    id: 'air-ultrabook',
    name: 'Aetheris Air - Carbon',
    series: 'UltraBook Series',
    description: 'An impossibly thin slab of pure magnesium-aluminum. Built for silent, high-efficiency premium mobility.',
    price: '$1,499',
    cpu: 'Intel Core Ultra 7 vPro (16 Cores)',
    gpu: 'Intel Arc Xe High-Performance',
    ram: '32GB LPDDR5X (Onboard)',
    storage: '1TB NVMe PCIe 4.0 SSD',
    display: '14" 2.8K 120Hz Liquid OLED',
    weight: '0.9 kg',
    accentColor: '#e2e8f0',
    badge: 'FEATHERWEIGHT'
  },
  {
    id: 'studio-creator',
    name: 'Aetheris Studio - Genesis',
    series: 'Creator Edition',
    description: 'A mathematical canvas for artists, filmmakers, and neural modelers. Mini-LED display with extreme color gamut precision.',
    price: '$2,899',
    cpu: 'AMD Ryzen 9 7945HX (16 Cores)',
    gpu: 'NVIDIA RTX Studio 4080 (12GB)',
    ram: '96GB DDR5 Dual Channel',
    storage: '4TB NVMe PCIe 5.0 SSD (RAID)',
    display: '16" 4K 165Hz Mini-LED (DCI-P3)',
    weight: '1.8 kg',
    accentColor: '#7928ca',
    badge: 'CREATIVE APEX'
  },
  {
    id: 'pro-business',
    name: 'Aetheris Pro - Executive',
    series: 'Business Series',
    description: 'Futuristic business computing. Featuring hardware-level neural encryption, enterprise lockouts, and massive battery density.',
    price: '$1,899',
    cpu: 'Intel Core Ultra 9 185H (16 Cores)',
    gpu: 'Intel Graphics Iris Xe Elite',
    ram: '32GB DDR5 Enterprise-Grade',
    storage: '1TB Self-Encrypting SSD',
    display: '15.6" UHD 144Hz Matte Panel',
    weight: '1.3 kg',
    accentColor: '#4facfe',
    badge: 'ENTERPRISE CORE'
  }
];

export default function Models() {
  const [compareModel1, setCompareModel1] = useState(MODELS_DATA[0].id);
  const [compareModel2, setCompareModel2] = useState(MODELS_DATA[1].id);

  const model1 = MODELS_DATA.find(m => m.id === compareModel1);
  const model2 = MODELS_DATA.find(m => m.id === compareModel2);

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="text-center mb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 w-fit mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
          <span className="font-orbitron text-[9px] tracking-[0.25em] text-brand-blue font-bold uppercase">
            AETHERIS SPEC CATALOG
          </span>
        </motion.div>
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron mb-4">
          Choose Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-purple">Weapon</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
          Four distinct categories. Built from solid high-tech composites and customized with high-intensity component architectures to meet any computational task.
        </p>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full blur-[90px] -z-10" />
      </div>

      {/* 1. MODELS CATALOG GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
        {MODELS_DATA.map((model) => (
          <motion.div
            key={model.id}
            whileHover={{ y: -4 }}
            className="glassmorphism-card rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Top decorative accent */}
            <div 
              className="absolute top-0 left-0 w-full h-[3px] transition-all duration-300"
              style={{ background: `linear-gradient(90deg, ${model.accentColor}, transparent)` }}
            />
            
            {/* Soft glowing ambient circle */}
            <div 
              className="absolute top-[-20%] right-[-10%] w-48 h-48 rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none"
              style={{ backgroundColor: model.accentColor }}
            />

            <div>
              {/* Badge & Series */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-orbitron text-[10px] tracking-wider text-slate-500 uppercase">
                  {model.series}
                </span>
                <span 
                  className="font-orbitron text-[9px] font-bold tracking-widest px-2.5 py-0.5 rounded-full border"
                  style={{ 
                    borderColor: `${model.accentColor}40`, 
                    color: model.accentColor,
                    backgroundColor: `${model.accentColor}10`
                  }}
                >
                  {model.badge}
                </span>
              </div>

              {/* Title & Price */}
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h3 className="text-xl md:text-2xl font-black font-orbitron text-white group-hover:text-brand-blue transition-colors">
                  {model.name}
                </h3>
                <span className="font-orbitron text-lg font-bold text-white">
                  {model.price}
                </span>
              </div>

              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6 font-light">
                {model.description}
              </p>

              {/* Specs Quick Board */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 mb-8 text-xs">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-400 truncate">{model.cpu}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-400 truncate">{model.gpu}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MemoryStick className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-400 truncate">{model.ram}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-400 truncate">{model.display}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-auto">
              <NavLink 
                to="/3d-showcase" 
                className="text-xs font-orbitron tracking-widest text-slate-400 hover:text-white flex items-center gap-1.5 group/btn"
              >
                INTERACTIVE 3D
                <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
              </NavLink>
              <NavLink 
                to="/pricing" 
                className="px-6 py-2 rounded-md font-orbitron text-[10px] font-bold tracking-widest text-brand-black uppercase transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${model.accentColor}, #ffffff)`
                }}
              >
                CONFIGURE
              </NavLink>
            </div>

          </motion.div>
        ))}
      </div>

      {/* 2. PRODUCT COMPARISON SECTION */}
      <section className="glassmorphism p-8 rounded-xl border border-white/10 relative overflow-hidden">
        
        {/* Soft backdrop radial light */}
        <div className="absolute top-[10%] left-[45%] w-80 h-80 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="flex items-center gap-3 mb-10">
          <ArrowRightLeft className="w-6 h-6 text-brand-blue shadow-glow-blue" />
          <h2 className="text-xl md:text-2xl font-bold uppercase font-orbitron">
            Compare Models Side-by-Side
          </h2>
        </div>

        {/* Dropdowns Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          <div className="flex flex-col gap-2">
            <label className="font-orbitron text-[10px] tracking-wider text-slate-500 uppercase">
              Select Weapon 01
            </label>
            <select
              value={compareModel1}
              onChange={(e) => setCompareModel1(e.target.value)}
              className="bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue/50 font-orbitron tracking-wide"
            >
              {MODELS_DATA.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-orbitron text-[10px] tracking-wider text-slate-500 uppercase">
              Select Weapon 02
            </label>
            <select
              value={compareModel2}
              onChange={(e) => setCompareModel2(e.target.value)}
              className="bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue/50 font-orbitron tracking-wide"
            >
              {MODELS_DATA.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Comparison Dashboard Grid */}
        <div className="border border-white/5 rounded-lg overflow-hidden divide-y divide-white/5 text-xs md:text-sm font-light">
          
          {/* Header Row */}
          <div className="grid grid-cols-3 bg-white/5 px-6 py-4 font-orbitron font-bold tracking-wider text-white">
            <div>SPECIFICATIONS</div>
            <div className="text-brand-blue truncate">{model1.name}</div>
            <div className="text-brand-purple truncate">{model2.name}</div>
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">PRICE</div>
            <div className="font-bold text-white">{model1.price}</div>
            <div className="font-bold text-white">{model2.price}</div>
          </div>

          {/* CPU Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">PROCESSOR</div>
            <div className="text-slate-200">{model1.cpu}</div>
            <div className="text-slate-200">{model2.cpu}</div>
          </div>

          {/* GPU Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">GRAPHICS</div>
            <div className="text-slate-200">{model1.gpu}</div>
            <div className="text-slate-200">{model2.gpu}</div>
          </div>

          {/* RAM Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">MEMORY</div>
            <div className="text-slate-200">{model1.ram}</div>
            <div className="text-slate-200">{model2.ram}</div>
          </div>

          {/* Storage Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">STORAGE</div>
            <div className="text-slate-200">{model1.storage}</div>
            <div className="text-slate-200">{model2.storage}</div>
          </div>

          {/* Display Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">DISPLAY PANEL</div>
            <div className="text-slate-200">{model1.display}</div>
            <div className="text-slate-200">{model2.display}</div>
          </div>

          {/* Weight Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div className="font-orbitron tracking-wider text-slate-400 text-xs">WEIGHT</div>
            <div className="text-slate-200">{model1.weight}</div>
            <div className="text-slate-200">{model2.weight}</div>
          </div>

        </div>

      </section>

    </div>
  );
}
