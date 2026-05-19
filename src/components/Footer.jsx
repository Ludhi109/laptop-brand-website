import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Cpu, Send, Globe, Terminal, Activity, Sliders } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <footer className="relative mt-auto border-t border-white/5 bg-brand-black/90 backdrop-blur-md pt-16 pb-8 overflow-hidden z-20">
      {/* Background soft glowing ring */}
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-brand-blue/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Information */}
        <div className="flex flex-col gap-4">
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-md bg-gradient-to-tr from-brand-blue to-brand-purple p-[1px]">
              <div className="w-full h-full bg-brand-black rounded-md flex items-center justify-center">
                <Cpu className="w-4 h-4 text-brand-blue" />
              </div>
            </div>
            <span className="font-orbitron font-extrabold text-lg tracking-widest text-white group-hover:text-brand-blue transition-colors">
              AETHERIS
            </span>
          </NavLink>
          <p className="text-slate-400 text-sm leading-relaxed mt-2">
            Engineering futuristic, absolute computing instruments. Blending aesthetic luxury with unstoppable processing power.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-400 hover:text-brand-blue hover:border-brand-blue/30 hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-1" title="Global Array">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-400 hover:text-brand-blue hover:border-brand-blue/30 hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-1" title="Terminal">
              <Terminal className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-400 hover:text-brand-blue hover:border-brand-blue/30 hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-1" title="Telemetry Stats">
              <Activity className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-400 hover:text-brand-blue hover:border-brand-blue/30 hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-1" title="System Settings">
              <Sliders className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-orbitron text-xs font-bold uppercase tracking-widest text-white mb-6 border-l-2 border-brand-blue pl-2">
            Collections
          </h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><NavLink to="/models" className="text-slate-400 hover:text-brand-blue transition-colors">Aetheris RX (Gaming)</NavLink></li>
            <li><NavLink to="/models" className="text-slate-400 hover:text-brand-blue transition-colors">Aetheris Air (UltraBook)</NavLink></li>
            <li><NavLink to="/models" className="text-slate-400 hover:text-brand-blue transition-colors">Aetheris Studio (Creator)</NavLink></li>
            <li><NavLink to="/models" className="text-slate-400 hover:text-brand-blue transition-colors">Aetheris Pro (Business)</NavLink></li>
          </ul>
        </div>

        {/* Platform Info */}
        <div>
          <h4 className="font-orbitron text-xs font-bold uppercase tracking-widest text-white mb-6 border-l-2 border-brand-purple pl-2">
            Experience
          </h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><NavLink to="/3d-showcase" className="text-slate-400 hover:text-brand-blue transition-colors">Interactive 3D Config</NavLink></li>
            <li><NavLink to="/specs" className="text-slate-400 hover:text-brand-blue transition-colors">Hardware Dashboard</NavLink></li>
            <li><NavLink to="/features" className="text-slate-400 hover:text-brand-blue transition-colors">AI Core Performance</NavLink></li>
            <li><NavLink to="/gallery" className="text-slate-400 hover:text-brand-blue transition-colors">Renders & Setups</NavLink></li>
          </ul>
        </div>

        {/* High-tech Newsletter */}
        <div className="flex flex-col gap-4">
          <h4 className="font-orbitron text-xs font-bold uppercase tracking-widest text-white mb-2 border-l-2 border-brand-blue pl-2">
            Stay Updated
          </h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Subscribe to receive telemetry briefs, engineering updates, and launch events.
          </p>
          <form onSubmit={handleSubmit} className="relative mt-2">
            <div className="flex rounded-lg overflow-hidden border border-white/10 bg-brand-black focus-within:border-brand-blue/50 focus-within:shadow-glow-blue transition-all duration-300">
              <input
                type="email"
                placeholder="Enter cyber mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-4 py-2.5 text-xs text-white focus:outline-none placeholder:text-slate-600"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-brand-blue to-brand-accent text-brand-black px-4 flex items-center justify-center hover:opacity-90 active:scale-95 transition-all duration-300"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            {submitted && (
              <span className="absolute left-0 bottom-[-24px] text-[10px] text-brand-blue font-orbitron animate-pulse">
                TRANSMISSION RECEIVED SUCCESSFULLY.
              </span>
            )}
          </form>
        </div>
      </div>

      {/* Copywrite and telemetry data */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} AETHERIS LABS INC. ALL POWER RESERVED.</p>
        <div className="flex items-center gap-6 font-orbitron tracking-widest">
          <span>LATENCY: 12MS</span>
          <span className="text-brand-blue">SYSTEMS: OPERATIONAL</span>
        </div>
      </div>
    </footer>
  );
}
