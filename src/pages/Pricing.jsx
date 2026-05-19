import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Cpu, Zap, Star, ShieldCheck, HeartHandshake } from 'lucide-react';

const PRICING_TIERS = [
  {
    id: 'core',
    name: 'Aetheris Core',
    description: 'Perfect for elite developers and administrative executives.',
    basePrice: 1899,
    accent: '#e2e8f0',
    popular: false,
    specs: [
      'Intel Core Ultra 7 (16 Cores)',
      'NVIDIA GeForce RTX 4070 (8GB)',
      '16" 144Hz Liquid IPS display',
      '100% sRGB Color Accuracy',
      'Aetheris Vapor Cooling Standard',
      'Standard 1-Year Warranty Protection'
    ]
  },
  {
    id: 'elite',
    name: 'Elite Apex',
    description: 'Our most popular setup. Crafted for extreme gaming and media design.',
    basePrice: 2899,
    accent: '#00f2fe',
    popular: true,
    specs: [
      'Intel Core i9-14900HX (24 Cores)',
      'NVIDIA GeForce RTX 4080 (12GB)',
      '16" 240Hz Liquid Nebula OLED',
      '100% DCI-P3 Calibrated Panel',
      'Aetheris Vapor Cooling Liquid Metal',
      'Priority 2-Year Direct Warranty Coverage'
    ]
  },
  {
    id: 'ultimate',
    name: 'Ultimate Absolute',
    description: 'No compromises. Designed for AI research, modeling, and elite gaming.',
    basePrice: 3999,
    accent: '#7928ca',
    popular: false,
    specs: [
      'Intel Core i9 Extreme (24 Cores)',
      'NVIDIA GeForce RTX 5090 (16GB)',
      '18" 360Hz Liquid Nebula OLED',
      '100% Adobe RGB Mini-LED backlit',
      'Aetheris Vapor Cooling Dual fan liquid metal',
      'Supreme 3-Year Zero-Latency Direct Support'
    ]
  }
];

export default function Pricing() {
  const [selectedTier, setSelectedTier] = useState('elite');
  
  // Custom upgrade states
  const [ramUpgrade, setRamUpgrade] = useState(false);
  const [ssdUpgrade, setSsdUpgrade] = useState(false);
  const [coprocessor, setCoprocessor] = useState(false);

  // Find active tier
  const activeTierObj = PRICING_TIERS.find(t => t.id === selectedTier);

  // Calculate final dynamic price
  let finalPrice = activeTierObj.basePrice;
  if (ramUpgrade) finalPrice += 200;
  if (ssdUpgrade) finalPrice += 250;
  if (coprocessor) finalPrice += 150;

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Header Info */}
      <div className="text-center mb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 w-fit mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
          <span className="font-orbitron text-[9px] tracking-[0.25em] text-brand-blue font-bold uppercase">
            AETHERIS ACQUISITION MATRIX
          </span>
        </motion.div>
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron mb-4">
          Elite Purchase <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-purple">Tiers</span>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto font-light leading-relaxed">
          Configure memory banks, customize storage IOPS arrays, and checkout via Aetheris Secure Direct.
        </p>
      </div>

      {/* 1. THREE COLUMN CARDS MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
        {PRICING_TIERS.map((tier) => (
          <motion.div
            key={tier.id}
            onClick={() => setSelectedTier(tier.id)}
            whileHover={{ y: -6 }}
            className={`glassmorphism rounded-2xl p-8 flex flex-col justify-between border cursor-pointer relative overflow-hidden transition-all duration-300 ${
              selectedTier === tier.id
                ? 'border-brand-blue shadow-glow-blue scale-[1.02]'
                : 'border-white/5 hover:border-white/20'
            }`}
          >
            {/* Highlighting popular tag */}
            {tier.popular && (
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-brand-blue font-orbitron text-[8px] font-bold tracking-widest uppercase">
                <Star className="w-3 h-3 fill-brand-blue" />
                RECOMMENDED
              </div>
            )}

            <div>
              {/* Category */}
              <span className="font-orbitron text-xs font-bold tracking-widest text-slate-500 uppercase block mb-1">
                AETHERIS CONFIG
              </span>

              {/* Title & Description */}
              <h3 className="font-orbitron text-xl md:text-2xl font-black text-white mb-2 uppercase">
                {tier.name}
              </h3>
              <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
                {tier.description}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-8 border-b border-white/5 pb-6">
                <span className="font-orbitron text-3xl md:text-4xl font-extrabold text-white">
                  ${tier.basePrice}
                </span>
                <span className="font-orbitron text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  / BASE SPEC
                </span>
              </div>

              {/* Features list */}
              <ul className="flex flex-col gap-4 text-xs font-light mb-8">
                {tier.specs.map((spec, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" />
                    <span className="text-slate-300 leading-normal">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Check overlay active */}
            <div className="mt-auto">
              <div className={`w-full py-3.5 rounded-md font-orbitron text-[10px] font-bold tracking-widest uppercase text-center border transition-all duration-300 ${
                selectedTier === tier.id
                  ? 'bg-gradient-to-r from-brand-blue to-brand-accent text-brand-black border-transparent font-black shadow-glow-blue'
                  : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
              }`}>
                {selectedTier === tier.id ? 'ACTIVE SPECIFICATION' : 'SELECT SPEC'}
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* 2. DYNAMIC UPGRADES CALCULATOR & SUMMARY CHECKOUT */}
      <section className="glassmorphism rounded-xl border border-white/10 p-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
        
        {/* Custom check indicators */}
        <div className="flex flex-col gap-6 text-left">
          
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Cpu className="w-5 h-5 text-brand-blue" />
            <h3 className="font-orbitron text-sm font-bold uppercase text-white tracking-widest">
              CUSTOM UPGRADES ASSEMBLY
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            
            {/* Upgrade 1: Memory */}
            <label className="flex items-center justify-between p-4 rounded bg-brand-black/40 border border-white/5 cursor-pointer hover:border-brand-blue/30 transition-all duration-300">
              <div className="flex items-start gap-3 select-none">
                <input
                  type="checkbox"
                  checked={ramUpgrade}
                  onChange={(e) => setRamUpgrade(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-blue bg-brand-black border-white/10 mt-1 accent-brand-blue"
                />
                <div className="flex flex-col text-xs">
                  <span className="font-orbitron text-white font-bold uppercase tracking-wide">
                    UPGRADE MEMORY CORE (+32GB DDR5)
                  </span>
                  <span className="text-slate-500 font-light mt-0.5">Increases compiling speeds, dual-channel rendering caches.</span>
                </div>
              </div>
              <span className="font-orbitron text-xs font-bold text-brand-blue shrink-0 ml-4">
                +$200
              </span>
            </label>

            {/* Upgrade 2: Storage */}
            <label className="flex items-center justify-between p-4 rounded bg-brand-black/40 border border-white/5 cursor-pointer hover:border-brand-blue/30 transition-all duration-300">
              <div className="flex items-start gap-3 select-none">
                <input
                  type="checkbox"
                  checked={ssdUpgrade}
                  onChange={(e) => setSsdUpgrade(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-blue bg-brand-black border-white/10 mt-1 accent-brand-blue"
                />
                <div className="flex flex-col text-xs">
                  <span className="font-orbitron text-white font-bold uppercase tracking-wide">
                    UPGRADE SSD BANK (+2TB PCIe 5.0)
                  </span>
                  <span className="text-slate-500 font-light mt-0.5">Increases read speed, massive data storage array storage.</span>
                </div>
              </div>
              <span className="font-orbitron text-xs font-bold text-brand-blue shrink-0 ml-4">
                +$250
              </span>
            </label>

            {/* Upgrade 3: AI Coprocessor */}
            <label className="flex items-center justify-between p-4 rounded bg-brand-black/40 border border-white/5 cursor-pointer hover:border-brand-blue/30 transition-all duration-300">
              <div className="flex items-start gap-3 select-none">
                <input
                  type="checkbox"
                  checked={coprocessor}
                  onChange={(e) => setCoprocessor(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-blue bg-brand-black border-white/10 mt-1 accent-brand-blue"
                />
                <div className="flex flex-col text-xs">
                  <span className="font-orbitron text-white font-bold uppercase tracking-wide">
                    COGNITIVE AI CO-PROCESSOR
                  </span>
                  <span className="text-slate-500 font-light mt-0.5">Dedicated microchip for AI-driven rendering sequences.</span>
                </div>
              </div>
              <span className="font-orbitron text-xs font-bold text-brand-blue shrink-0 ml-4">
                +$150
              </span>
            </label>

          </div>

        </div>

        {/* Dynamic Price checkout column */}
        <div className="border border-white/5 rounded-lg bg-black/40 p-8 flex flex-col justify-between h-full relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-brand-purple/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="flex flex-col gap-4 text-left mb-8">
            <span className="font-orbitron text-[9px] tracking-[0.25em] text-slate-500 font-bold block">
              FINAL INVOICE TELEMETRY
            </span>
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-orbitron text-lg font-bold text-white uppercase truncate">
                {activeTierObj.name} CUSTOM
              </h4>
              <span className="font-orbitron text-3xl font-extrabold text-brand-blue shadow-glow-blue shrink-0">
                ${finalPrice}
              </span>
            </div>
            <p className="text-slate-400 text-xs font-light leading-relaxed">
              Equipped with our signature magnesium-aluminum thermal chassis, full RGB mechanical mech keyboard deck, and dynamic liquid-metal thermal conduits.
            </p>
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <button
              onClick={() => alert(`Redirecting to secure gateway... Total: $${finalPrice}`)}
              className="w-full py-4 rounded-md bg-gradient-to-r from-brand-blue to-brand-accent text-brand-black font-orbitron text-xs font-black tracking-widest uppercase hover:shadow-glow-blue hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              PROCEED TO PURCHASE
            </button>
            <div className="flex items-center justify-center gap-6 text-[10px] font-orbitron text-slate-500 tracking-widest">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-brand-blue" /> CRYPTO SECURE</span>
              <span className="flex items-center gap-1"><HeartHandshake className="w-3.5 h-3.5 text-brand-purple" /> DIRECT SUPPORT</span>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
