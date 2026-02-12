import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScanlineOverlay from '../components/ScanlineOverlay';
import AnimatedSection from '../components/AnimatedSection';
import Icon from '../components/Icon';

const LayoutGeneration = () => {
  const [layoutMode, setLayoutMode] = useState('auto');
  const [spacing, setSpacing] = useState(12);
  const [cornerRadius, setCornerRadius] = useState(12);
  const [exportRatio, setExportRatio] = useState('1:1');
  const [alignment, setAlignment] = useState('center');
  const [hoveredTile, setHoveredTile] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const previewRef = useRef(null);

  const mockImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop&auto=format', alt: 'Tech abstract' },
    { id: 2, src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=600&fit=crop&auto=format', alt: 'Matrix code' },
    { id: 3, src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop&auto=format', alt: 'Coding screen' },
    { id: 4, src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=400&fit=crop&auto=format', alt: 'Laptop setup' },
    { id: 5, src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format', alt: 'Dashboard' },
    { id: 6, src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=600&fit=crop&auto=format', alt: 'Analytics' },
    { id: 7, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&auto=format', alt: 'Food plate' },
    { id: 8, src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop&auto=format', alt: 'Art design' },
    { id: 9, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&auto=format', alt: 'Mountain' },
  ];

  const layoutModes = [
    { id: 'auto', label: 'Auto', icon: 'Sparkles' },
    { id: 'symmetric', label: 'Symmetric Grid', icon: 'Grid3x3' },
    { id: 'dynamic', label: 'Dynamic Grid', icon: 'LayoutGrid' },
    { id: 'masonry', label: 'Masonry', icon: 'LayoutDashboard' },
  ];

  const exportRatios = [
    { id: '1:1', label: '1:1', width: 1, height: 1 },
    { id: '4:5', label: '4:5', width: 4, height: 5 },
    { id: '16:9', label: '16:9', width: 16, height: 9 },
    { id: '9:16', label: '9:16', width: 9, height: 16 },
  ];

  const alignments = [
    { id: 'start', icon: 'AlignStartVertical' },
    { id: 'center', icon: 'AlignCenterVertical' },
    { id: 'end', icon: 'AlignEndVertical' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReset = useCallback(() => {
    setLayoutMode('auto');
    setSpacing(12);
    setCornerRadius(12);
    setExportRatio('1:1');
    setAlignment('center');
  }, []);

  const getGridLayout = () => {
    switch (layoutMode) {
      case 'symmetric':
        return 'grid-cols-3';
      case 'dynamic':
        return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';
      case 'masonry':
        return 'columns-2 md:columns-3 lg:columns-4';
      default:
        return 'grid-cols-2 md:grid-cols-3';
    }
  };

  const getAspectRatioClass = () => {
    const ratio = exportRatios.find(r => r.id === exportRatio);
    if (!ratio) return 'aspect-square';
    if (ratio.width === ratio.height) return 'aspect-square';
    if (ratio.width > ratio.height) return 'aspect-video';
    return 'aspect-[9/16]';
  };

  const renderPreviewGrid = () => {
    if (layoutMode === 'masonry') {
      return (
        <div className={`${getGridLayout()} gap-0`} style={{ gap: `${spacing}px` }}>
          {mockImages.map((img, index) => (
            <div
              key={img.id}
              className="break-inside-avoid mb-0 group relative overflow-hidden transition-all duration-300"
              style={{ 
                marginBottom: `${spacing}px`,
                borderRadius: `${cornerRadius}px` 
              }}
              onMouseEnter={() => setHoveredTile(img.id)}
              onMouseLeave={() => setHoveredTile(null)}
            >
              <div
                className="relative overflow-hidden"
                style={{ 
                  borderRadius: `${cornerRadius}px`,
                  transform: hoveredTile === img.id ? 'scale(1.02)' : 'scale(1)',
                  transition: 'transform 0.3s ease'
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover"
                  style={{
                    transform: `translateY(${(scrollY * 0.02 * (index % 3)) - 10}px)`,
                    transition: 'transform 0.1s ease-out'
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/400x400/000000/00FFFF?text=IMAGE';
                  }}
                />
                <div 
                  className={`absolute inset-0 border-2 transition-all duration-300 pointer-events-none ${
                    hoveredTile === img.id ? 'border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.5)]' : 'border-transparent'
                  }`}
                  style={{ borderRadius: `${cornerRadius}px` }}
                />
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div 
        className={`grid ${getGridLayout()}`}
        style={{ gap: `${spacing}px` }}
      >
        {mockImages.map((img, index) => (
          <div
            key={img.id}
            className="relative overflow-hidden group"
            style={{ borderRadius: `${cornerRadius}px` }}
            onMouseEnter={() => setHoveredTile(img.id)}
            onMouseLeave={() => setHoveredTile(null)}
          >
            <div
              className="aspect-square overflow-hidden"
              style={{ 
                borderRadius: `${cornerRadius}px`,
                transform: hoveredTile === img.id ? 'scale(1.02)' : 'scale(1)',
                transition: 'transform 0.3s ease'
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                style={{
                  transform: `translateY(${(scrollY * 0.015 * (index % 4)) - 5}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/400x400/000000/00FFFF?text=IMAGE';
                }}
              />
            </div>
            <div 
              className={`absolute inset-0 border-2 transition-all duration-300 pointer-events-none ${
                hoveredTile === img.id ? 'border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.5)]' : 'border-transparent'
              }`}
              style={{ borderRadius: `${cornerRadius}px` }}
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <ScanlineOverlay />
      <Header />

      <main className="pt-20 pb-24">
        {/* Toolbar Section */}
        <section className="sticky top-16 md:top-20 z-30 bg-black/95 backdrop-blur-sm border-b border-cyan-400/20">
          <div className="container mx-auto px-4 md:px-6 py-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Link
                  to="/upload"
                  className="flex items-center gap-2 px-4 py-2 border border-cyan-400/30 text-cyan-400/70 hover:border-cyan-400 hover:text-cyan-400 text-xs uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                >
                  <Icon name="ArrowLeft" className="w-4 h-4" />
                  Back
                </Link>
                <div className="hidden md:block h-6 w-px bg-cyan-400/20" />
                <h1 className="text-lg md:text-xl font-bold uppercase tracking-wider">
                  Layout <span className="text-cyan-400">Generator</span>
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {layoutModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setLayoutMode(mode.id)}
                    className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                      layoutMode === mode.id
                        ? 'bg-cyan-400 text-black'
                        : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400 hover:text-cyan-400'
                    }`}
                    style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
                  >
                    <Icon name={mode.icon} className="w-4 h-4" />
                    <span className="hidden sm:inline">{mode.label}</span>
                  </button>
                ))}
                <div className="h-6 w-px bg-cyan-400/20 mx-2" />
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 border border-red-500/30 text-red-400 hover:border-red-500 hover:bg-red-500/10 text-xs uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
                >
                  <Icon name="RotateCcw" className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Real-time Preview */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 border border-cyan-400/50 flex items-center justify-center"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                    >
                      <Icon name="Eye" className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold uppercase tracking-wider">Real-time Preview</h2>
                      <p className="text-white/40 text-xs">Hover tiles for interactive effects</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/30 text-xs">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span>LIVE</span>
                  </div>
                </div>

                <div
                  ref={previewRef}
                  className="relative bg-black/50 border border-cyan-400/20 p-4 md:p-6 overflow-hidden"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
                >
                  {/* Aspect Ratio Overlay */}
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-1 bg-black/80 border border-cyan-400/30 text-xs">
                    <Icon name="Maximize2" className="w-3 h-3 text-cyan-400" />
                    <span className="text-cyan-400">{exportRatio}</span>
                  </div>

                  <div className={`mx-auto max-w-4xl ${getAspectRatioClass()} relative overflow-hidden`}>
                    <div className="absolute inset-0">
                      {renderPreviewGrid()}
                    </div>
                  </div>

                  {/* Corner Indicators */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400/30" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400/30" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400/30" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400/30" />
                </div>
              </AnimatedSection>
            </div>

            {/* Layout Controls */}
            <div className="lg:col-span-1">
              <AnimatedSection delay={0.2}>
                <div
                  className="border border-cyan-400/20 p-5 sticky top-40"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
                >
                  <h3 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
                    <Icon name="SlidersHorizontal" className="w-5 h-5 text-cyan-400" />
                    Controls
                  </h3>

                  {/* Spacing Slider */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-white/70 text-xs uppercase tracking-wider">Spacing</label>
                      <span className="text-cyan-400 text-sm font-bold">{spacing}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="48"
                      value={spacing}
                      onChange={(e) => setSpacing(Number(e.target.value))}
                      className="w-full h-2 bg-cyan-400/20 rounded-none appearance-none cursor-pointer accent-cyan-400"
                      style={{
                        background: `linear-gradient(to right, #00FFFF ${(spacing / 48) * 100}%, rgba(0,255,255,0.2) ${(spacing / 48) * 100}%)`
                      }}
                    />
                  </div>

                  {/* Corner Radius Slider */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-white/70 text-xs uppercase tracking-wider">Corner Radius</label>
                      <span className="text-cyan-400 text-sm font-bold">{cornerRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min="8"
                      max="16"
                      value={cornerRadius}
                      onChange={(e) => setCornerRadius(Number(e.target.value))}
                      className="w-full h-2 bg-cyan-400/20 rounded-none appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #00FFFF ${((cornerRadius - 8) / 8) * 100}%, rgba(0,255,255,0.2) ${((cornerRadius - 8) / 8) * 100}%)`
                      }}
                    />
                  </div>

                  {/* Alignment Toggles */}
                  <div className="mb-6">
                    <label className="text-white/70 text-xs uppercase tracking-wider block mb-3">Alignment</label>
                    <div className="flex gap-2">
                      {alignments.map((align) => (
                        <button
                          key={align.id}
                          onClick={() => setAlignment(align.id)}
                          className={`flex-1 flex items-center justify-center py-3 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                            alignment === align.id
                              ? 'bg-cyan-400 text-black'
                              : 'border border-cyan-400/30 text-white/50 hover:border-cyan-400'
                          }`}
                          style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}
                        >
                          <Icon name={align.icon} className="w-5 h-5" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Export Ratio */}
                  <div className="mb-6">
                    <label className="text-white/70 text-xs uppercase tracking-wider block mb-3">Export Ratio</label>
                    <div className="grid grid-cols-2 gap-2">
                      {exportRatios.map((ratio) => (
                        <button
                          key={ratio.id}
                          onClick={() => setExportRatio(ratio.id)}
                          className={`flex items-center justify-center py-3 text-xs font-bold transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                            exportRatio === ratio.id
                              ? 'bg-cyan-400 text-black'
                              : 'border border-cyan-400/30 text-white/50 hover:border-cyan-400 hover:text-cyan-400'
                          }`}
                          style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
                        >
                          {ratio.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Export Button */}
                  <button
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-cyan-400 text-black font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:bg-cyan-300 hover:scale-[1.02] active:scale-95 group"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
                  >
                    <Icon name="Download" className="w-5 h-5" />
                    Export Layout
                  </button>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <section className="py-8">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection delay={0.4}>
              <div
                className="border border-cyan-400/20 p-6 md:p-8"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 border border-cyan-400/50 flex items-center justify-center flex-shrink-0"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                  >
                    <Icon name="Lightbulb" className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Performance Tips & Best Practices</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="flex items-start gap-3">
                        <Icon name="Zap" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Optimal Image Count</p>
                          <p className="text-white/40 text-xs">6-12 images produce the best layouts</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Image" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Resolution Matters</p>
                          <p className="text-white/40 text-xs">Higher res = sharper exports</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Ratio" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Aspect Ratios</p>
                          <p className="text-white/40 text-xs">4:5 is optimal for Instagram</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Layers" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Mix Orientations</p>
                          <p className="text-white/40 text-xs">Combine portrait & landscape</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Palette" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Color Harmony</p>
                          <p className="text-white/40 text-xs">Similar tones create cohesion</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Move" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Spacing Balance</p>
                          <p className="text-white/40 text-xs">8-16px spacing works best</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-8">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection delay={0.5}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div
                  className="border border-cyan-400/20 p-4 text-center"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-cyan-400">{mockImages.length}</p>
                  <p className="text-white/40 text-xs uppercase tracking-wider mt-1">Images</p>
                </div>
                <div
                  className="border border-cyan-400/20 p-4 text-center"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-cyan-400">{spacing}px</p>
                  <p className="text-white/40 text-xs uppercase tracking-wider mt-1">Spacing</p>
                </div>
                <div
                  className="border border-cyan-400/20 p-4 text-center"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-cyan-400">{cornerRadius}px</p>
                  <p className="text-white/40 text-xs uppercase tracking-wider mt-1">Radius</p>
                </div>
                <div
                  className="border border-cyan-400/20 p-4 text-center"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-cyan-400">{exportRatio}</p>
                  <p className="text-white/40 text-xs uppercase tracking-wider mt-1">Ratio</p>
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

export default LayoutGeneration;