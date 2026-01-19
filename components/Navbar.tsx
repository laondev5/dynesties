
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { Menu, X } from 'lucide-react';

declare const gsap: any;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 bg-white/80 backdrop-blur-md border-b border-gray-100 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-slate-900">
          Abuja Dynasties<span className="text-zinc-400">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide uppercase transition-colors relative group ${
                location.pathname === link.path ? 'text-black' : 'text-gray-500 hover:text-black'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-black origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left ${location.pathname === link.path ? 'scale-x-100' : ''}`} />
            </Link>
          ))}
          <Link 
            to="/schedule" 
            className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-black/5"
          >
            Schedule Call
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-900" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 top-20 bg-white z-40 lg:hidden transition-all duration-500 ease-in-out flex flex-col items-center justify-center space-y-8 ${
          isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className="text-2xl font-serif font-medium"
          >
            {link.name}
          </Link>
        ))}
        <Link 
          to="/schedule"
          onClick={() => setIsOpen(false)}
          className="bg-black text-white px-8 py-4 rounded-full text-lg font-medium"
        >
          Schedule a Free Call
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
