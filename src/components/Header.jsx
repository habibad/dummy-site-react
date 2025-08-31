import React, { useState, useEffect } from 'react';
import { Home, Phone, Calendar } from 'lucide-react';  // Example of importing icons

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-30 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'} border-b border-[var(--georgian-light)]`}>
      <div className="container mx-auto flex items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[var(--georgian-brown)] to-[var(--georgian-accent)] shadow-lg group-hover:shadow-xl transition-shadow duration-300 flex items-center justify-center">
              <Home className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--georgian-brown)] transition-colors">Georgian Oasis</span>
            <p className="text-sm text-[var(--georgian-sage)] font-medium">Assisted Living</p>
          </div>
        </a>
        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2">
          <span className="sr-only">Toggle Menu</span>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-[var(--text-primary)]">
            <path d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        <ul className={`${open ? 'block' : 'hidden'} md:flex gap-8 text-sm font-medium`}>
          {["Home", "Services", "Gallery", "Activities", "About", "Contact"].map((label) => (
            <li key={label}>
              <a href={`#${label.toLowerCase()}`} className="text-[var(--text-secondary)] hover:text-[var(--georgian-brown)] transition-colors">{label}</a>
            </li>
          ))}
        </ul>
        <button className="inline-flex items-center gap-2 rounded-2xl button-primary px-6 py-3 text-white shadow-lg font-medium">
          <Calendar className="h-4 w-4" />
          <span>Schedule Visit</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
