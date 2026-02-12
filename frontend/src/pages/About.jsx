import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScanlineOverlay from '../components/ScanlineOverlay';
import AnimatedSection from '../components/AnimatedSection';
import GlitchText from '../components/GlitchText';
import ChamferedCard from '../components/ChamferedCard';
import Icon from '../components/Icon';

const About = () => {
  const [activeTab, setActiveTab] = useState('colors');
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const designTokens = {
    colors: [
      { name: 'Void Black', value: '#000000', desc: 'Primary background' },
      { name: 'Neon Cyan', value: '#00FFFF', desc: 'Primary accent' },
      { name: 'Pure White', value: '#FFFFFF', desc: 'Text color' },
      { name: 'Cyan Glow', value: 'rgba(0,255,255,0.3)', desc: 'Glow effects' },
      { name: 'Error Red', value: '#FF3333', desc: 'Error states' },
      { name: 'Success Green', value: '#00FF88', desc: 'Success states' }
    ],
    typography: [
      { name: 'JetBrains Mono', usage: 'Primary font', weight: '400-700' },
      { name: 'Headlines', usage: 'Uppercase, tracking-wider', size: '4xl-8xl' },
      { name: 'Body', usage: 'Normal case', size: 'sm-lg' },
      { name: 'Labels', usage: 'Uppercase, tracking-[0.3em]', size: 'xs-sm' }
    ],
    effects: [
      { name: 'Chamfered Corners', desc: 'clip-path polygon cuts' },
      { name: 'Scanline Overlay', desc: 'Repeating gradient lines' },
      { name: 'Glitch Animation', desc: 'RGB split on text' },
      { name: 'Neon Glow', desc: 'Box-shadow with cyan' },
      { name: 'Hard Shadows', desc: 'No blur, offset shadows' }
    ]
  };

  const supportedFormats = [
    { format: 'JPG/JPEG', icon: 'Image', maxSize: '20MB', desc: 'Standard compressed images' },
    { format: 'PNG', icon: 'FileImage', maxSize: '25MB', desc: 'Lossless with transparency' },
    { format: 'WEBP', icon: 'ImagePlus', maxSize: '20MB', desc: 'Modern optimized format' }
  ];

  const privacyFeatures = [
    { icon: 'Shield', title: 'Session-Based Storage', desc: 'Your images are stored temporarily in your browser session only.' },
    { icon: 'Clock', title: '24-Hour Retention', desc: 'Exported files are available for download for 24 hours, then automatically deleted.' },
    { icon: 'Lock', title: 'No Server Upload', desc: 'Images are processed client-side. We never upload your files to external servers.' },
    { icon: 'Trash2', title: 'Clear Anytime', desc: 'Use the Reset Session button to immediately clear all stored data.' }
  ];

  const credits = [
    { category: 'Fonts', items: ['JetBrains Mono - JetBrains'] },
    { category: 'Icons', items: ['Lucide Icons - Open Source'] },
    { category: 'Framework', items: ['React 20+', 'Vite', 'Tailwind CSS v4'] },
    { category: 'Inspiration', items: ['Cyberpunk 2077', 'Blade Runner', 'Ghost in the Shell'] }
  ];

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <ScanlineOverlay />
      <Header />

      <main className="pt-20 pb-24">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=1080&fit=crop&auto=format"
              alt="Cyberpunk matrix background"
              className="w-full h-full object-cover opacity-15"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x1080/000000/00FFFF?text=ABOUT';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
          </div>

          <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-cyan-400/5 rotate-45" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 border border-cyan-400/5 -rotate-12" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <AnimatedSection>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 text-xs uppercase tracking-[0.3em]">// SYSTEM INFO</span>
              </div>
              <GlitchText
                text="ABOUT"
                className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight block"
              />
              <GlitchText
                text="GLITCHGEN"
                className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-cyan-400 block"
              />
              <p className="text-white/60 text-lg md:text-xl max-w-2xl mt-6 leading-relaxed">
                A cyberpunk-inspired collage generator that transforms your ordinary images into extraordinary digital art pieces with glitch aesthetics.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* About Mission Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <div
                  className="relative overflow-hidden border border-cyan-400/20"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))' }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop&auto=format"
                    alt="Circuit board technology"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/000000/00FFFF?text=TECH';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-black/80 border border-cyan-400/30">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    <span className="text-cyan-400 text-xs uppercase tracking-wider">Mission</span>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 border border-cyan-400/50 flex items-center justify-center"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                  >
                    <Icon name="Target" className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider">Our Mission</h2>
                </div>
                <div className="space-y-4 text-white/70">
                  <p className="text-lg leading-relaxed">
                    We believe everyone deserves access to powerful creative tools. GlitchGen democratizes digital art creation by providing an intuitive, browser-based collage generator.
                  </p>
                  <p className="leading-relaxed">
                    Traditional image editing software is complex and expensive. Our solution? A streamlined, cyberpunk-aesthetic tool that turns your photos into stunning visual compositions in minutes, not hours.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-4">
                    <span className="px-4 py-2 border border-cyan-400/30 text-cyan-400 text-xs uppercase tracking-wider">Free to Use</span>
                    <span className="px-4 py-2 border border-cyan-400/30 text-cyan-400 text-xs uppercase tracking-wider">No Sign-up</span>
                    <span className="px-4 py-2 border border-cyan-400/30 text-cyan-400 text-xs uppercase tracking-wider">Privacy First</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Design System Section */}
        <section className="py-16 md:py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <AnimatedSection>
              <div className="text-center mb-12">
                <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">// VISUAL IDENTITY</p>
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                  DESIGN <span className="text-cyan-400">SYSTEM</span>
                </h2>
                <p className="text-white/50 mt-4 max-w-2xl mx-auto">
                  CYBERPUNK DNA: Void Black backgrounds, Neon Cyan accents, chamfered corners, scanline overlays, and energetic glitch animations.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div
                className="border border-cyan-400/20 p-6 md:p-8"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {['colors', 'typography', 'effects'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-3 text-xs uppercase tracking-wider font-bold transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                        activeTab === tab
                          ? 'bg-cyan-400 text-black'
                          : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400 hover:text-cyan-400'
                      }`}
                      style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Colors Tab */}
                {activeTab === 'colors' && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {designTokens.colors.map((color, index) => (
                      <div key={index} className="text-center">
                        <div
                          className="w-full aspect-square mb-3 border border-cyan-400/20"
                          style={{ 
                            backgroundColor: color.value,
                            clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
                            boxShadow: color.value === '#00FFFF' ? '0 0 20px rgba(0,255,255,0.3)' : 'none'
                          }}
                        />
                        <p className="text-white text-sm font-bold">{color.name}</p>
                        <p className="text-white/40 text-xs">{color.value}</p>
                        <p className="text-white/30 text-xs mt-1">{color.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Typography Tab */}
                {activeTab === 'typography' && (
                  <div className="space-y-6">
                    {designTokens.typography.map((type, index) => (
                      <div
                        key={index}
                        className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-cyan-400/10"
                        style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                      >
                        <div>
                          <p className="text-lg font-bold text-white">{type.name}</p>
                          <p className="text-white/40 text-sm">{type.usage}</p>
                        </div>
                        <div className="mt-2 md:mt-0">
                          <span className="px-3 py-1 bg-cyan-400/10 text-cyan-400 text-xs">
                            {type.weight || type.size}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Effects Tab */}
                {activeTab === 'effects' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {designTokens.effects.map((effect, index) => (
                      <div
                        key={index}
                        className="p-4 border border-cyan-400/20 hover:border-cyan-400 transition-all duration-300 group"
                        style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
                      >
                        <p className="text-white font-bold mb-2 group-hover:text-cyan-400 transition-colors duration-300">{effect.name}</p>
                        <p className="text-white/40 text-sm">{effect.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Supported Formats Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection>
              <div className="text-center mb-12">
                <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">// FILE SUPPORT</p>
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                  SUPPORTED <span className="text-cyan-400">FORMATS</span>
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {supportedFormats.map((format, index) => (
                <AnimatedSection key={format.format} delay={index * 0.1}>
                  <ChamferedCard className="h-full">
                    <div className="text-center">
                      <div
                        className="w-16 h-16 mx-auto border border-cyan-400/50 flex items-center justify-center mb-4"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                      >
                        <Icon name={format.icon} className="w-8 h-8 text-cyan-400" />
                      </div>
                      <h3 className="text-xl font-bold uppercase tracking-wider mb-2">{format.format}</h3>
                      <p className="text-white/50 text-sm mb-4">{format.desc}</p>
                      <div className="flex items-center justify-center gap-2">
                        <Icon name="HardDrive" className="w-4 h-4 text-cyan-400/50" />
                        <span className="text-cyan-400 text-sm">Max: {format.maxSize}</span>
                      </div>
                    </div>
                  </ChamferedCard>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.4}>
              <div
                className="mt-8 p-6 border border-cyan-400/20 text-center"
                style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Icon name="Layers" className="w-5 h-5 text-cyan-400" />
                  <span className="text-lg font-bold">Maximum Files: <span className="text-cyan-400">50</span></span>
                </div>
                <p className="text-white/40 text-sm">Upload up to 50 images per session for your collage</p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Privacy & Storage Section */}
        <section className="py-16 md:py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <AnimatedSection>
              <div className="text-center mb-12">
                <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">// DATA HANDLING</p>
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                  PRIVACY & <span className="text-cyan-400">STORAGE</span>
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {privacyFeatures.map((feature, index) => (
                <AnimatedSection key={feature.title} delay={index * 0.1}>
                  <div
                    className="p-6 border border-cyan-400/20 hover:border-cyan-400 transition-all duration-300 group"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 border border-cyan-400/50 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all duration-300"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                      >
                        <Icon name={feature.icon} className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold uppercase tracking-wider mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                          {feature.title}
                        </h3>
                        <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.5}>
              <div
                className="mt-8 p-6 bg-cyan-400/5 border border-cyan-400/30"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                <div className="flex items-start gap-4">
                  <Icon name="AlertCircle" className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                  <div>
                    <p className="text-white font-bold mb-2">Important Notice</p>
                    <p className="text-white/60 text-sm">
                      All processing happens in your browser. Your images never leave your device unless you choose to download the final export. Exported files are retained for 24 hours to allow re-downloads, then permanently deleted from our temporary cache.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Credits Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection>
              <div className="text-center mb-12">
                <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">// ACKNOWLEDGMENTS</p>
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                  <span className="text-cyan-400">CREDITS</span>
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {credits.map((credit, index) => (
                <AnimatedSection key={credit.category} delay={index * 0.1}>
                  <div
                    className="p-6 border border-cyan-400/20 h-full"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
                  >
                    <h3 className="text-lg font-bold uppercase tracking-wider text-cyan-400 mb-4">{credit.category}</h3>
                    <ul className="space-y-2">
                      {credit.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-white/60 text-sm">
                          <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400/50" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection>
              <div
                className="relative p-8 md:p-12 border border-cyan-400/30 text-center overflow-hidden"
                style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))' }}
              >
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=400&fit=crop&auto=format"
                    alt="Code background"
                    className="w-full h-full object-cover opacity-10"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/1200x400/000000/00FFFF?text=START';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black" />
                </div>

                <div className="relative z-10">
                  <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-4">
                    READY TO <span className="text-cyan-400">CREATE?</span>
                  </h2>
                  <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
                    Jump into the editor and start building your cyberpunk collage masterpiece.
                  </p>
                  <Link
                    to="/upload"
                    className="inline-flex items-center gap-3 px-10 py-5 bg-cyan-400 text-black font-bold uppercase tracking-wider text-lg hover:bg-cyan-300 active:scale-95 transition-all duration-300 group"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
                  >
                    <Icon name="Upload" className="w-6 h-6" />
                    Start Uploading
                    <Icon name="ArrowRight" className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;