import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-2xl bg-dark-850/90 hover:bg-purple-600 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white flex items-center justify-center shadow-lg shadow-black/50 hover:shadow-glow-purple backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer animate-in fade-in zoom-in-75"
      aria-label="Back to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

