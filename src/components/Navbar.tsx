import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WhatsAppIcon } from './Contact';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    { name: 'Home', href: '#home' },
    { name: 'Subjects', href: '#subjects' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-4 border-b border-gray-100'
          : 'bg-white/50 backdrop-blur-sm py-6 border-b border-purple-50/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-10">
          
          {/* Logo brand configuration following Editorial mockup */}
          <a
            id="logo-brand-link"
            href="#home"
            className="flex items-baseline gap-2.5 group transition-opacity"
          >
            <span className="text-2xl font-black text-purple-800 tracking-tighter italic select-none group-hover:text-purple-600 transition-colors">
              K2
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 select-none hidden sm:inline-block">
              Home & Online Tutoring
            </span>
          </a>

          {/* Desktop Navigation Link Items - Editorial Layout style */}
          <nav id="desktop-nav-links" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-[10px] font-extrabold uppercase tracking-[0.25em] text-gray-400 hover:text-purple-800 active:text-purple-950 transition-all duration-250 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* WhatsApp CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              id="desktop-whatsapp-cta"
              href="https://wa.me/263774675739"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-green-600 active:bg-green-700 transition-colors shadow-sm duration-150"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile hamburger menu trigger */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-toggle-button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-purple-950 hover:text-purple-700 p-1.5 rounded-md hover:bg-purple-50 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu using motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden shadow-md"
          >
            <div className="px-6 pt-3 pb-8 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-sans text-xs font-black uppercase tracking-[0.2em] text-gray-500 hover:text-purple-800 px-3 py-2.5 rounded hover:bg-purple-50/50 transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 px-3">
                <a
                  id="mobile-whatsapp-cta"
                  href="https://wa.me/263774675739"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center px-4 py-3 text-xs font-black uppercase tracking-[0.2em] text-white bg-[#25D366] hover:bg-green-600 active:bg-green-700 rounded-lg shadow-sm space-x-2 transition-colors duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>WhatsApp Us Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
