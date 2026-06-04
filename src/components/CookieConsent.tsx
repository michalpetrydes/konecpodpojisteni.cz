import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cookie, X } from 'lucide-react';

interface CookieConsentProps {
  onNavigate: (tab: 'gdpr' | 'cookies' | 'terms') => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    // Check if user has already made a selection
    const consent = localStorage.getItem('cookies_consent_status');
    if (!consent) {
      // Show banner after a slight delay for better UX
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookies_consent_status', 'accepted_all');
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem('cookies_consent_status', 'accepted_essential');
    setIsVisible(false);
  };

  const handleLinkClick = (e: React.MouseEvent, doc: 'gdpr' | 'cookies' | 'terms') => {
    e.preventDefault();
    onNavigate(doc);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 bg-[#040c17]/95 border-t border-white/10 backdrop-blur-xl shadow-2xl"
          id="cookie-consent-banner"
        >
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Context & Info */}
            <div className="flex items-start gap-4 text-left max-w-3xl">
              <div className="p-3 bg-[#1ebd85]/10 border border-[#1ebd85]/20 rounded-xl text-[#1ebd85] shrink-0 hidden sm:block">
                <Cookie className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 sm:gap-0">
                  <Cookie className="w-4 h-4 text-[#1ebd85] sm:hidden inline" />
                  Ochrana vašeho soukromí a cookies
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Tento web využívá nezbytné technické cookies pro správnou funkčnost kalkulačky podpojištění a anonymní analytické cookies k vyhodnocování návštěvnosti. Podrobné informace naleznete v našich{' '}
                  <button
                    onClick={(e) => handleLinkClick(e, 'cookies')}
                    className="text-[#1ebd85] hover:underline font-bold bg-transparent border-0 p-0 cursor-pointer text-xs sm:text-sm focus:outline-none"
                  >
                    Zásadách cookies
                  </button>{' '}
                  a v sekci{' '}
                  <button
                    onClick={(e) => handleLinkClick(e, 'gdpr')}
                    className="text-[#1ebd85] hover:underline font-bold bg-transparent border-0 p-0 cursor-pointer text-xs sm:text-sm focus:outline-none"
                  >
                    GDPR
                  </button>
                  .
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
              <button
                onClick={handleAcceptEssential}
                className="w-full sm:w-auto px-5 py-3 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white hover:bg-white/5 font-extrabold text-2xs sm:text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer text-center"
              >
                Pouze nezbytné
              </button>
              <button
                onClick={handleAcceptAll}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#1ebd85] to-[#12865b] text-white font-extrabold text-2xs sm:text-xs uppercase tracking-widest rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#1ebd85]/10 cursor-pointer text-center"
              >
                Přijmout vše
              </button>
              
              {/* Silent close / X */}
              <button 
                onClick={handleAcceptEssential}
                className="absolute top-3 right-3 lg:static text-slate-500 hover:text-white p-1 transition-colors cursor-pointer"
                title="Zavřít"
              >
                <X className="w-4 h-4 lg:w-5 lg:h-5" />
              </button>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
