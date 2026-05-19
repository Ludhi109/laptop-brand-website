import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, ShieldCheck, Cpu, MessageSquareCode, Activity, Search } from 'lucide-react';

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'How does the AI Performance Core accelerate frame rates?',
    answer: 'The Aetheris AI Chip works alongside the GPU to intercept rendering queues. By dynamically adjusting core voltage lanes and utilizing deep-neural frame interpolation, it reconstructs pixels on-the-fly, generating up to 2.3x graphic processing bandwidth with minimal input lag.'
  },
  {
    id: 2,
    question: 'Can I upgrade physical memory and storage slots after purchase?',
    answer: 'Yes. While Aetheris Air (UltraBook) features onboard memory optimized for efficiency, the Aetheris RX (Gaming) and Aetheris Studio (Creator) models offer accessible SO-DIMM RAM slots (supporting up to 96GB DDR5) and dual M.2 PCIe Gen 5 SSD slots for high-speed upgrades.'
  },
  {
    id: 3,
    question: 'What is the longevity of the liquid-metal thermal conduits?',
    answer: 'We utilize a proprietary, non-corrosive gallium-indium thermal composite. Unlike standard thermal pastes that dry out and degrade over time, Aetheris liquid-metal conduits are hermetically sealed and maintain perfect thermal conductivity for up to 10 years without requiring replacement.'
  },
  {
    id: 4,
    question: 'How do I customize the keyboard RGB lighting profiles?',
    answer: 'You can adjust profiles via our dedicated Showcase page configurator or through the built-in system telemetry dashboard. Emitters support custom fluid colors, reactive key-press indicators, and hardware-level lighting synchronization with supported peripherals.'
  }
];

export default function Support() {
  const [expandedFaq, setExpandedFaq] = useState(null);
  
  // Warranty Checker States
  const [serialNumber, setSerialNumber] = useState('');
  const [warrantyResult, setWarrantyResult] = useState(null);

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const handleCheckWarranty = (e) => {
    e.preventDefault();
    if (!serialNumber) return;

    // Simulate search latency
    setWarrantyResult('searching');
    setTimeout(() => {
      if (serialNumber.trim().toUpperCase() === 'AE-9999-X') {
        setWarrantyResult({
          model: 'AETHERIS ULTIMATE APEX',
          status: 'SUPREME ACTIVE PROTECTION',
          remaining: '3 Years (Zero-Latency Coverage)',
          color: 'text-brand-blue'
        });
      } else {
        setWarrantyResult({
          model: 'AETHERIS STANDARD SYSTEM',
          status: 'ACTIVE CARE COVERAGE',
          remaining: '1 Year (Standard Warranty)',
          color: 'text-brand-purple'
        });
      }
    }, 1200);
  };

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Header Info */}
      <div className="text-center mb-16 relative">
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron mb-4">
          Support <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-accent to-brand-purple">Center</span>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto font-light leading-relaxed">
          Access technical FAQ telemetry arrays, validate hardware serial warranties, or initialize direct support tickets with Aetheris Engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        
        {/* LEFT COLUMN: ACCORDION FAQ */}
        <div className="flex flex-col gap-6 text-left">
          
          <div className="flex items-center gap-2.5 border-b border-white/5 pb-4 mb-2">
            <HelpCircle className="w-5 h-5 text-brand-blue shadow-glow-blue" />
            <h2 className="font-orbitron text-sm font-bold uppercase tracking-wider text-white">
              FAQ TELEMETRY DATABASE
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = expandedFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className={`glassmorphism rounded-lg border transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-brand-blue/40 shadow-glow-blue bg-brand-blue/5' : 'border-white/5 hover:border-white/15'
                  }`}
                >
                  {/* Question Button bar */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-orbitron text-xs md:text-sm font-bold text-white tracking-wide">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-blue' : ''}`} />
                  </button>

                  {/* Collapsible Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-5 text-xs md:text-sm text-slate-400 font-light leading-relaxed border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

        </div>

        {/* RIGHT COLUMN: WARRANTY CHECKER & SUPPORT FORM */}
        <div className="flex flex-col gap-8 text-left">
          
          {/* Warranty Telemetry Tool */}
          <div className="glassmorphism rounded-xl border border-white/10 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
              <ShieldCheck className="w-5 h-5 text-brand-purple shadow-glow-purple" />
              <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-white">
                WARRANTY TELEMETRY CHECK
              </h3>
            </div>

            <p className="text-slate-400 text-xs font-light leading-relaxed mb-4">
              Input your physical Aetheris chassis serial number to verify active warranty coverage registers (e.g. Try: <strong className="text-brand-blue font-bold font-orbitron">AE-9999-X</strong>).
            </p>

            <form onSubmit={handleCheckWarranty} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter serial number..."
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                className="flex-grow bg-brand-black border border-white/10 rounded px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-purple/50 font-orbitron tracking-widest placeholder:text-slate-600 uppercase"
                required
              />
              <button
                type="submit"
                className="px-6 bg-white/5 hover:bg-brand-purple/10 text-slate-300 hover:text-white border border-white/10 hover:border-brand-purple/30 rounded flex items-center justify-center transition-all duration-300 font-orbitron text-[10px] font-bold tracking-widest uppercase"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Checker response */}
            {warrantyResult && (
              <div className="mt-4 pt-4 border-t border-white/5 text-[10px] font-orbitron">
                {warrantyResult === 'searching' ? (
                  <div className="flex items-center gap-2 text-slate-400 animate-pulse">
                    <Activity className="w-4 h-4 text-brand-blue animate-spin" />
                    <span>QUERYING SECURE SERVER REGISTERS...</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-bold">MODEL TYPE:</span>
                      <span className="text-white font-bold">{warrantyResult.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-bold">WARRANTY STATUS:</span>
                      <span className={`${warrantyResult.color} font-black`}>{warrantyResult.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-bold">REMAINING PERIOD:</span>
                      <span className="text-white font-bold">{warrantyResult.remaining}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Support Ticket Creation */}
          <div className="glassmorphism rounded-xl border border-white/10 p-6">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
              <MessageSquareCode className="w-5 h-5 text-brand-blue shadow-glow-blue" />
              <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-white">
                INITIALIZE SECURE TICKET
              </h3>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert("Ticket dispatched. Telemetry token: TK-883-X"); }} className="flex flex-col gap-4 text-xs font-light">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">CLIENT NAME</label>
                  <input type="text" placeholder="John Doe" className="bg-brand-black border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-blue/50" required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">SECURE EMAIL</label>
                  <input type="email" placeholder="john@domain.com" className="bg-brand-black border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-blue/50" required />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">INCIDENT TELEMETRY BRIEF</label>
                <textarea placeholder="Describe incident parameters..." rows="3" className="bg-brand-black border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-blue/50 resize-none" required />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-brand-blue to-brand-accent text-brand-black font-orbitron text-[10px] font-black tracking-widest uppercase hover:shadow-glow-blue active:scale-95 transition-all duration-300 rounded"
              >
                DISPATCH SECURE TICKET
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
