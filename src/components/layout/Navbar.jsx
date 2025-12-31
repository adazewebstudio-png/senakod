import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-[padding,background-color] duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-white/20 py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="container flex justify-between items-center bg-transparent">
        <Link to="/" className="flex items-center gap-3 z-50 group">
          <div className="relative overflow-hidden rounded-full ring-2 ring-[var(--accent)]/50 p-0.5 transition-transform duration-500 group-hover:scale-105">
            <img src="/assets/logo.jpeg" alt="Senakod Hotel" className="h-10 w-10 rounded-full object-cover" />
          </div>
          <span className={`text-2xl font-heading font-black tracking-tight ${scrolled || isOpen ? 'text-[var(--secondary)]' : 'text-[var(--secondary)]'} group-hover:text-[var(--primary)] transition-colors`}> SENAKOD </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-medium transition-colors hover:text-[var(--primary)] ${location.pathname === link.path ? 'text-[var(--primary)]' : 'text-gray-700'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/rooms" className="btn btn-primary py-2 px-4 text-sm">
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden z-[60] p-2 text-[var(--secondary)] hover:text-[var(--primary)] transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 w-full h-[100dvh] z-40 bg-[var(--bg-body)] flex flex-col pt-32 px-8 gap-6 md:hidden shadow-2xl overflow-y-auto"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-3xl font-heading font-bold border-b border-gray-200 pb-4 ${location.pathname === link.path ? 'text-[var(--primary)]' : 'text-[var(--secondary)]'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/rooms" onClick={() => setIsOpen(false)} className="btn btn-primary text-xl px-8 py-4 w-full text-center mt-4 shadow-lg shadow-[var(--primary)]/20">
              Book a Room
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
