import { Link } from 'react-router-dom';
import Icon from './Icon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Github', icon: 'Github' },
    { name: 'Twitter', icon: 'Twitter' },
    { name: 'Linkedin', icon: 'Linkedin' },
  ];

  return (
    <footer
      className="bg-black border-t border-cyan-400/20 py-12"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 border-2 border-cyan-400 flex items-center justify-center" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}>
                <Icon name="Zap" className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-white font-bold text-lg uppercase tracking-wider">GLITCH<span className="text-cyan-400">GEN</span></span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              Transform your images with cutting-edge AI glitch effects. Create unique digital art in seconds.
            </p>
          </div>

          <div>
            <h4 className="text-cyan-400 uppercase text-sm tracking-widest mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white/50 hover:text-cyan-400 text-sm transition-colors duration-300">Home</Link></li>
              <li><Link to="/upload" className="text-white/50 hover:text-cyan-400 text-sm transition-colors duration-300">Upload</Link></li>
              <li><a href="#features" className="text-white/50 hover:text-cyan-400 text-sm transition-colors duration-300">Features</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cyan-400 uppercase text-sm tracking-widest mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 border border-cyan-400/30 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all duration-300"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                >
                  <Icon name={social.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-cyan-400/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs uppercase tracking-widest">
            © {currentYear} GlitchGen. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/30 text-xs">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span>SYSTEM ONLINE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;