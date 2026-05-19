import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Models', path: '/models' },
    { name: 'Showcase 3D', path: '/3d-showcase' },
    { name: 'Specs', path: '/specs' },
    { name: 'Features', path: '/features' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Support', path: '/support' },
    { name: 'Contact', path: '/contact' },
  ];

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-3 bg-brand-black/80 backdrop-blur-md border-b border-white/5' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Futuristic Brand Logo */}
        <NavLink 
          to="/" 
          className="flex items-center gap-2 group focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-purple p-[1px] shadow-glow-blue transition-transform duration-500 group-hover:rotate-180">
            <div className="w-full h-full bg-brand-black rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-brand-blue" />
            </div>
          </div>
          <span className="font-orbitron font-black text-xl tracking-[0.25em] bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-brand-blue transition-all duration-300 group-hover:text-brand-blue">
            AETHERIS
          </span>
        </NavLink>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 glassmorphism rounded-full px-6 py-2 border border-white/5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative px-4 py-1.5 font-orbitron text-xs tracking-wider uppercase transition-all duration-300 rounded-full ${
                  isActive
                    ? 'text-brand-blue font-bold shadow-neon-border bg-brand-blue/10 border border-brand-blue/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Brand Call-To-Action Button */}
        <div className="hidden lg:block">
          <NavLink
            to="/pricing"
            className="relative inline-flex items-center justify-center px-6 py-2 font-orbitron text-xs font-semibold tracking-widest text-brand-black uppercase bg-gradient-to-r from-brand-blue to-brand-accent rounded-md overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-glow-blue active:scale-95"
          >
            ORDER NOW
          </NavLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg bg-white/5 text-slate-300 hover:text-brand-blue transition-colors focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[60px] h-[calc(100vh-60px)] bg-brand-black/95 backdrop-blur-lg border-t border-white/5 transition-all duration-500 ease-in-out transform ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        } z-40`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `w-full text-center py-3 font-orbitron text-lg tracking-widest uppercase transition-all duration-300 rounded-lg ${
                  isActive
                    ? 'text-brand-blue bg-brand-blue/10 border border-brand-blue/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
              style={{
                animationDelay: `${idx * 50}ms`
              }}
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink
            to="/pricing"
            onClick={() => setIsOpen(false)}
            className="w-full text-center mt-4 py-4 font-orbitron text-sm font-semibold tracking-widest text-brand-black bg-gradient-to-r from-brand-blue to-brand-accent rounded-lg shadow-glow-blue uppercase"
          >
            ORDER NOW
          </NavLink>
        </div>
      </div>
    </header>
  );
}
