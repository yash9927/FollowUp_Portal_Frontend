import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Icons = {
  Close: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
};

const Modal = ({ isOpen, onClose, children, title }) => {
  const [animationPhase, setAnimationPhase] = useState('entering');

  // Reset animation phase when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setAnimationPhase('entering');
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      // Restore body scroll when modal closes
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle the sequence of animations
  const handleAnimationComplete = () => {
    if (animationPhase === 'entering') {
      setAnimationPhase('centered');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-xl"
          />

          {/* Modal with 3-stage animation */}
          <motion.div
            key="modal"
            initial={{ 
              x: "-120%",           // Completely off-screen left
              opacity: 0,
              scale: 0.5,           // Start very small
              rotateY: 30           // 3D angle
            }}
            animate={animationPhase === 'entering' ? 
              { 
                x: "-20%",           // HALF-OFF SCREEN (Only the right edge peeks in)
                opacity: 1,
                scale: 0.7,          // Stay compressed/small
                rotateY: 15,
                transition: { 
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1] 
                }
              } : 
              { 
                x: "0%",             // Slide to perfect center
                opacity: 1,
                scale: 1,            // Pop to 100% size
                rotateY: 0,
                transition: { 
                  duration: 0.7,
                  ease: [0.34, 1.56, 0.64, 1], // The "Elastic" snap effect
                  delay: 0.5         // The pause duration while half-off screen
                }
              }
            }
            exit={{ 
              x: "120%",             // Fly out to the right
              opacity: 0,
              scale: 0.5,
              transition: { 
                duration: 0.6,
                ease: "easeIn"
              }
            }}
            onAnimationComplete={handleAnimationComplete}
            className="relative w-[95vw] max-w-6xl h-[90vh] max-h-[900px] overflow-hidden rounded-3xl bg-white shadow-2xl flex flex-col border border-white/20 shadow-primary-900/20"
          >
            {/* Modal Header with Title and Close Button */}
            <div className="flex-shrink-0 px-6 sm:px-8 md:px-8   bg-primary-900 ">
              <div className="flex items-center justify-between">
                {title && (
                  <h2 className="text-sm sm:text-sm md:text-sm font-bold text-white tracking-tight">
                    {title}
                  </h2>
                )}
                <button 
                  onClick={onClose}
                  className="p-3 -mr-2 text-slate-400   rounded-xl transition-all duration-200 group"
                  aria-label="Close modal"
                >
                  <span className="block group-hover:scale-110 transition-transform">
                    {Icons.Close}
                  </span>
                </button>
              </div>
            </div>
            
            {/* Main Content Area - Scrollable with INVISIBLE SCROLLBAR */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 md:px-10 py-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {children}
            </div>

            {/* Optional Bottom Bar */}
            <div className="flex-shrink-0 px-6 sm:px-8 md:px-10 py-4 border-t border-slate-100 text-center">
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-slate-900 text-sm font-bold uppercase tracking-widest transition-all hover:underline underline-offset-4"
              >
                Press ESC or click here to close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;