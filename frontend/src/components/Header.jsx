import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', navOrder: 1 },
    { name: 'Upload', path: '/upload', navOrder: 2 },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-sm' : 'bg-transparent'
      }`}
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-8 h-8 border-2 border-cyan-400 bg-transparent flex items-center justify-center" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}>
                <Icon name="Zap" className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="absolute inset-0 bg-cyan-400/20 blur-md group-hover:blur-lg transition-all duration-300" />
            </div>
            <span className="text-white font-bold text-lg uppercase tracking-wider">GLITCH<span className="text-cyan-400">GEN</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.sort((a, b) => a.navOrder - b.navOrder).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative uppercase text-sm tracking-widest transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-cyan-400'
                    : 'text-white/70 hover:text-cyan-400'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_10px_#00FFFF]" />
                )}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-cyan-400/20">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.sort((a, b) => a.navOrder - b.navOrder).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`uppercase text-sm tracking-widest py-2 ${
                  location.pathname === link.path
                    ? 'text-cyan-400'
                    : 'text-white/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;