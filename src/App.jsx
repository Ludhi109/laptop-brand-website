import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';

// Page components
import Home from './pages/Home';
import Models from './pages/Models';
import Showcase from './pages/Showcase';
import Specs from './pages/Specs';
import Features from './pages/Features';
import Gallery from './pages/Gallery';
import Pricing from './pages/Pricing';
import Support from './pages/Support';
import Contact from './pages/Contact';

// Scroll to Top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant' // Instant snap for premium seamless route transition feel
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      {/* Dynamic route scroll utility */}
      <ScrollToTop />

      {/* Global Interactive Canvas & Particle backdrop */}
      <BackgroundEffects />

      {/* Main viewport structure */}
      <div className="flex flex-col min-h-screen relative z-10">
        
        {/* Floating glassmorphism navbar */}
        <Navbar />

        {/* Dynamic page container */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/models" element={<Models />} />
            <Route path="/3d-showcase" element={<Showcase />} />
            <Route path="/specs" element={<Specs />} />
            <Route path="/features" element={<Features />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/support" element={<Support />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Luxury-tech Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
