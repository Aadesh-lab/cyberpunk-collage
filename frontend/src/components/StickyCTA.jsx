import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <div className="bg-black/95 backdrop-blur-sm border-t border-cyan-400/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <p className="hidden md:block text-white/70 text-sm uppercase tracking-wider">
            Ready to create something glitchy?
          </p>
          <Link
            to="/upload"
            className="relative group flex items-center gap-3 px-8 py-3 bg-transparent border-2 border-cyan-400 text-cyan-400 uppercase text-sm tracking-widest font-bold hover:bg-cyan-400 hover:text-black transition-all duration-300"
            style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
          >
            <span className="absolute inset-0 bg-cyan-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative">Start Creating</span>
            <Icon name="ArrowRight" className="w-4 h-4 relative" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;