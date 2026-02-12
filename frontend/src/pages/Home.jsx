import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import GlitchText from '../components/GlitchText';
import ScanlineOverlay from '../components/ScanlineOverlay';
import ChamferedCard from '../components/ChamferedCard';
import AnimatedSection from '../components/AnimatedSection';
import StickyCTA from '../components/StickyCTA';

const Home = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
  }, []);

  const steps = [
    {
      number: '01',
      title: 'UPLOAD',
      description: 'Drag and drop your image or click to browse. Supports JPG, PNG, and WEBP.',
      icon: 'Upload',
    },
    {
      number: '02',
      title: 'GENERATE',
      description: 'Our AI applies cyberpunk-style glitch effects to transform your image.',
      icon: 'Cpu',
    },
    {
      number: '03',
      title: 'EXPORT',
      description: 'Download your glitched masterpiece in high resolution.',
      icon: 'Download',
    },
  ];

  const features = [
    {
      icon: 'Layers',
      title: 'MULTI-LAYER EFFECTS',
      description: 'Stack multiple glitch effects for complex, unique visuals.',
    },
    {
      icon: 'Sliders',
      title: 'FULL CONTROL',
      description: 'Adjust intensity, color shift, and distortion parameters.',
    },
    {
      icon: 'Zap',
      title: 'INSTANT PROCESSING',
      description: 'GPU-accelerated rendering delivers results in seconds.',
    },
    {
      icon: 'Palette',
      title: 'COLOR MANIPULATION',
      description: 'RGB splitting, chromatic aberration, and neon color overlays.',
    },
    {
      icon: 'Grid3x3',
      title: 'PIXEL SORTING',
      description: 'Advanced algorithms create stunning visual patterns.',
    },
    {
      icon: 'Sparkles',
      title: 'AI-POWERED',
      description: 'Machine learning optimizes effects for each unique image.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <ScanlineOverlay />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=1080&fit=crop&auto=format"
            alt="Digital matrix background"
            className="w-full h-full object-cover opacity-20"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1920x1080/000000/00FFFF?text=GLITCH';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </div>

        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-cyan-400/10 rotate-45 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-cyan-400/10 -rotate-12" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <div
            className={`transition-all duration-800 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDuration: '0.8s' }}
          >
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-6 animate-pulse">
              // AI-POWERED IMAGE TRANSFORMATION
            </p>
          </div>

          <div
            className={`transition-all duration-800 delay-200 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDuration: '0.8s', transitionDelay: '0.2s' }}
          >
            <GlitchText
              text="GLITCH YOUR"
              className="text-4xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight block mb-2"
            />
            <GlitchText
              text="REALITY"
              className="text-4xl md:text-7xl lg:text-8xl font-bold text-cyan-400 uppercase tracking-tight block"
              style={{ textShadow: '0 0 40px rgba(0, 255, 255, 0.5)' }}
            />
          </div>

          <div
            className={`transition-all duration-800 delay-400 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDuration: '0.8s', transitionDelay: '0.4s' }}
          >
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mt-8 mb-12 leading-relaxed">
              Transform ordinary images into extraordinary cyberpunk art. Powered by advanced AI algorithms and neural glitch synthesis.
            </p>
          </div>

          <div
            className={`transition-all duration-800 delay-600 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDuration: '0.8s', transitionDelay: '0.6s' }}
          >
            <Link
              to="/upload"
              className="relative inline-flex items-center gap-4 px-10 py-5 bg-transparent border-2 border-cyan-400 text-cyan-400 uppercase text-lg tracking-widest font-bold hover:bg-cyan-400 hover:text-black active:scale-95 transition-all duration-300 group"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
            >
              <span className="absolute inset-0 bg-cyan-400/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Icon name="Upload" className="w-6 h-6 relative" />
              <span className="relative">START UPLOAD</span>
              <Icon name="ArrowRight" className="w-6 h-6 relative group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          <div
            className={`transition-all duration-800 delay-800 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDuration: '0.8s', transitionDelay: '0.8s' }}
          >
            <div className="flex items-center justify-center gap-8 mt-16 text-white/30 text-xs uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                SYSTEM READY
              </span>
              <span>|</span>
              <span>NO SIGNUP REQUIRED</span>
              <span>|</span>
              <span>FREE TO USE</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Icon name="ChevronDown" className="w-8 h-8 text-cyan-400/50" />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/5 to-black" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">// PROCESS</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight">
              HOW IT <span className="text-cyan-400">WORKS</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={step.number} delay={index * 0.2}>
                <ChamferedCard className="h-full">
                  <div className="flex flex-col items-center text-center">
                    <span className="text-cyan-400/30 text-6xl font-bold mb-4">{step.number}</span>
                    <div className="w-16 h-16 border border-cyan-400 flex items-center justify-center mb-6" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}>
                      <Icon name={step.icon} className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-wider mb-3">{step.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </ChamferedCard>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.6} className="flex justify-center mt-12">
            <div className="flex items-center gap-4 text-white/30">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
              <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400" />
              <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400" />
              <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400" />
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 border border-cyan-400/5 rotate-45" />
        <div className="absolute bottom-0 left-0 w-64 h-64 border border-cyan-400/5 -rotate-12" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">// CAPABILITIES</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight">
              KEY <span className="text-cyan-400">FEATURES</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.1}>
                <div className="group relative p-6 border border-cyan-400/20 hover:border-cyan-400 transition-all duration-500" style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}>
                  <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative">
                    <div className="w-12 h-12 border border-cyan-400/50 flex items-center justify-center mb-4 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-500" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}>
                      <Icon name={feature.icon} className="w-6 h-6 text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-bold uppercase tracking-wider mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=600&fit=crop&auto=format"
            alt="Circuit board background"
            className="w-full h-full object-cover opacity-10"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1920x600/000000/00FFFF?text=GLITCH';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-cyan-950/20 to-black" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-400/30 mb-8">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 text-xs uppercase tracking-widest">READY TO INITIALIZE</span>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tight mb-6">
                START <span className="text-cyan-400">GLITCHING</span>
              </h2>
              <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12">
                No account required. Upload your image and watch the magic happen. Create unlimited glitch art for free.
              </p>

              <Link
                to="/upload"
                className="relative inline-flex items-center gap-4 px-12 py-6 bg-cyan-400 text-black uppercase text-lg tracking-widest font-bold hover:bg-white active:scale-95 transition-all duration-300 group"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                <span className="absolute inset-0 bg-white/50 blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                <Icon name="Rocket" className="w-6 h-6 relative" />
                <span className="relative">LAUNCH EDITOR</span>
              </Link>

              <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-cyan-400/10">
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-cyan-400">10K+</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Images Processed</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-cyan-400">50+</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Glitch Effects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-cyan-400">0.5s</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Avg Processing</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Home;