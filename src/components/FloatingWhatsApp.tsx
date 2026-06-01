import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { WhatsAppIcon } from './Contact';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds on load to draw helpful attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    // Hide it again after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div id="floating-whatsapp-root" className="fixed bottom-6 right-6 z-40 flex items-center col-reverse">
      
      {/* Interactive Tooltip bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.a
            id="whatsapp-floating-tooltip"
            href="https://wa.me/263774675739"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 15, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 15, scale: 0.9 }}
            className="absolute right-16 mr-3 bg-white border border-purple-100 px-4 py-2.5 rounded-2xl shadow-lg flex items-center space-x-2 text-purple-950 font-sans text-xs font-bold whitespace-nowrap cursor-pointer hover:border-purple-200"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span>Chat with Tutor Lawrence</span>
          </motion.a>
        )}
      </AnimatePresence>

      {/* Floating Pulse Rings and Main Action Button */}
      <motion.a
        id="whatsapp-floating-action-button"
        href="https://wa.me/263774675739"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:shadow-2xl transition-all"
        aria-label="Direct Chat over WhatsApp"
      >
        {/* Glow Ring */}
        <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping -z-10" />
        
        <WhatsAppIcon className="w-7 h-7 fill-white" />
      </motion.a>
    </div>
  );
}
