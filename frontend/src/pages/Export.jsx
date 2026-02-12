import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScanlineOverlay from '../components/ScanlineOverlay';
import AnimatedSection from '../components/AnimatedSection';
import Icon from '../components/Icon';

const Export = () => {
  const [selectedRatio, setSelectedRatio] = useState('1:1');
  const [selectedResolution, setSelectedResolution] = useState(1080);
  const [customResolution, setCustomResolution] = useState('');
  const [backgroundColor, setBackgroundColor] = useState('void');
  const [includeMargin, setIncludeMargin] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState('PNG');
  const [renderStatus, setRenderStatus] = useState('idle');
  const [renderProgress, setRenderProgress] = useState(0);
  const [estimatedSize, setEstimatedSize] = useState('12.4 MB');

  const ratios = [
    { id: '1:1', label: '1:1', desc: 'Square', width: 1, height: 1 },
    { id: '4:5', label: '4:5', desc: 'Portrait', width: 4, height: 5 },
    { id: '16:9', label: '16:9', desc: 'Landscape', width: 16, height: 9 },
    { id: '9:16', label: '9:16', desc: 'Story', width: 9, height: 16 }
  ];

  const resolutions = [
    { value: 1080, label: '1080p', desc: 'HD' },
    { value: 1440, label: '1440p', desc: '2K' },
    { value: 2160, label: '2160p', desc: '4K' },
    { value: 'custom', label: 'Custom', desc: 'Set your own' }
  ];

  const formats = [
    { id: 'PNG', icon: 'FileImage', desc: 'Lossless, transparent' },
    { id: 'JPG', icon: 'Image', desc: 'Smaller size' },
    { id: 'WEBP', icon: 'ImagePlus', desc: 'Modern, optimized' }
  ];

  const statusConfig = {
    idle: { label: 'Ready', color: 'text-white/50', bg: 'bg-white/10', icon: 'Circle' },
    queued: { label: 'Queued', color: 'text-yellow-400', bg: 'bg-yellow-400/20', icon: 'Clock', pulse: true },
    rendering: { label: 'Rendering', color: 'text-cyan-400', bg: 'bg-cyan-400/20', icon: 'Loader2', spin: true },
    ready: { label: 'Ready', color: 'text-green-400', bg: 'bg-green-400/20', icon: 'CheckCircle' },
    error: { label: 'Error', color: 'text-red-400', bg: 'bg-red-400/20', icon: 'AlertCircle' }
  };

  const calculateEstimatedSize = useCallback(() => {
    const baseSize = selectedResolution === 'custom' ? parseInt(customResolution) || 1080 : selectedResolution;
    const ratio = ratios.find(r => r.id === selectedRatio);
    const pixels = baseSize * baseSize * (ratio?.width || 1) * (ratio?.height || 1) / Math.max(ratio?.width || 1, ratio?.height || 1);
    let multiplier = selectedFormat === 'PNG' ? 4 : selectedFormat === 'JPG' ? 1.5 : 2;
    if (backgroundColor === 'transparent') multiplier *= 1.2;
    const sizeInMB = (pixels * multiplier / 1000000).toFixed(1);
    setEstimatedSize(`${sizeInMB} MB`);
  }, [selectedRatio, selectedResolution, customResolution, selectedFormat, backgroundColor]);

  useEffect(() => {
    calculateEstimatedSize();
  }, [calculateEstimatedSize]);

  const handleStartRender = () => {
    setRenderStatus('queued');
    setRenderProgress(0);

    setTimeout(() => {
      setRenderStatus('rendering');
      
      const interval = setInterval(() => {
        setRenderProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setRenderStatus('ready');
            return 100;
          }
          return prev + Math.random() * 15 + 5;
        });
      }, 500);
    }, 1500);
  };

  const handleDownload = () => {
    // TODO: connect API endpoint for actual download
    const link = document.createElement('a');
    link.href = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=1200&fit=crop&auto=format';
    link.download = `collage-${selectedRatio.replace(':', 'x')}-${selectedResolution}.${selectedFormat.toLowerCase()}`;
    link.click();
  };

  const handleReset = () => {
    setRenderStatus('idle');
    setRenderProgress(0);
  };

  const currentStatus = statusConfig[renderStatus];

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <ScanlineOverlay />
      <Header />

      <main className="pt-20 pb-24">
        {/* Page Header */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=400&fit=crop&auto=format"
              alt="Digital export background"
              className="w-full h-full object-cover opacity-10"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x400/000000/00FFFF?text=EXPORT';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <AnimatedSection>
              <div className="flex items-center gap-4 mb-4">
                <Link
                  to="/layout"
                  className="flex items-center gap-2 text-cyan-400/70 hover:text-cyan-400 text-xs uppercase tracking-wider transition-colors duration-300"
                >
                  <Icon name="ArrowLeft" className="w-4 h-4" />
                  Back to Layout
                </Link>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 text-xs uppercase tracking-[0.3em]">// EXPORT MODULE</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight">
                EXPORT <span className="text-cyan-400">COLLAGE</span>
              </h1>
              <p className="text-white/50 text-lg md:text-xl max-w-2xl mt-4">
                Configure your export settings and download your high-resolution masterpiece.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Export Options */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection delay={0.1}>
                <div
                  className="border border-cyan-400/20 p-6 md:p-8"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 border border-cyan-400/50 flex items-center justify-center"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                    >
                      <Icon name="Settings" className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h2 className="text-xl font-bold uppercase tracking-wider">Export Options</h2>
                  </div>

                  {/* Aspect Ratio */}
                  <div className="mb-8">
                    <label className="text-white/70 text-xs uppercase tracking-wider block mb-4">Aspect Ratio</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {ratios.map((ratio) => (
                        <button
                          key={ratio.id}
                          onClick={() => setSelectedRatio(ratio.id)}
                          className={`relative p-4 text-center transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                            selectedRatio === ratio.id
                              ? 'bg-cyan-400 text-black'
                              : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400 hover:text-cyan-400'
                          }`}
                          style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                        >
                          <span className="text-lg font-bold block">{ratio.label}</span>
                          <span className={`text-xs ${selectedRatio === ratio.id ? 'text-black/70' : 'text-white/40'}`}>{ratio.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Resolution */}
                  <div className="mb-8">
                    <label className="text-white/70 text-xs uppercase tracking-wider block mb-4">Resolution</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {resolutions.map((res) => (
                        <button
                          key={res.value}
                          onClick={() => setSelectedResolution(res.value)}
                          className={`relative p-4 text-center transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                            selectedResolution === res.value
                              ? 'bg-cyan-400 text-black'
                              : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400 hover:text-cyan-400'
                          }`}
                          style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                        >
                          <span className="text-lg font-bold block">{res.label}</span>
                          <span className={`text-xs ${selectedResolution === res.value ? 'text-black/70' : 'text-white/40'}`}>{res.desc}</span>
                        </button>
                      ))}
                    </div>
                    {selectedResolution === 'custom' && (
                      <div className="mt-4">
                        <input
                          type="number"
                          placeholder="Enter width in pixels"
                          value={customResolution}
                          onChange={(e) => setCustomResolution(e.target.value)}
                          className="w-full bg-black/50 border border-cyan-400/30 px-4 py-3 text-white placeholder-white/30 focus:border-cyan-400 focus:outline-none transition-colors duration-300"
                          style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Background Color */}
                  <div className="mb-8">
                    <label className="text-white/70 text-xs uppercase tracking-wider block mb-4">Background</label>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setBackgroundColor('void')}
                        className={`flex-1 flex items-center justify-center gap-3 p-4 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                          backgroundColor === 'void'
                            ? 'bg-cyan-400 text-black'
                            : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400'
                        }`}
                        style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                      >
                        <div className="w-6 h-6 bg-black border border-white/20 rounded-sm" />
                        <span className="font-bold">Void Black</span>
                      </button>
                      <button
                        onClick={() => setBackgroundColor('transparent')}
                        className={`flex-1 flex items-center justify-center gap-3 p-4 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                          backgroundColor === 'transparent'
                            ? 'bg-cyan-400 text-black'
                            : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400'
                        }`}
                        style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                      >
                        <div className="w-6 h-6 rounded-sm" style={{ background: 'repeating-conic-gradient(#333 0% 25%, #666 0% 50%) 50%/8px 8px' }} />
                        <span className="font-bold">Transparent</span>
                      </button>
                    </div>
                  </div>

                  {/* Include Margin Toggle */}
                  <div className="mb-8">
                    <button
                      onClick={() => setIncludeMargin(!includeMargin)}
                      className="flex items-center gap-4 group"
                    >
                      <div
                        className={`w-14 h-8 relative transition-all duration-300 ${
                          includeMargin ? 'bg-cyan-400' : 'bg-white/10'
                        }`}
                        style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
                      >
                        <div
                          className={`absolute top-1 w-6 h-6 bg-black transition-all duration-300 ${
                            includeMargin ? 'left-7' : 'left-1'
                          }`}
                          style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}
                        />
                      </div>
                      <span className="text-white/70 text-sm uppercase tracking-wider group-hover:text-white transition-colors duration-300">
                        Include Safe Margin
                      </span>
                    </button>
                  </div>

                  {/* File Format */}
                  <div>
                    <label className="text-white/70 text-xs uppercase tracking-wider block mb-4">File Format</label>
                    <div className="grid grid-cols-3 gap-3">
                      {formats.map((format) => (
                        <button
                          key={format.id}
                          onClick={() => setSelectedFormat(format.id)}
                          className={`relative p-4 text-center transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                            selectedFormat === format.id
                              ? 'bg-cyan-400 text-black'
                              : 'border border-cyan-400/30 text-white/70 hover:border-cyan-400 hover:text-cyan-400'
                          }`}
                          style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
                        >
                          <Icon name={format.icon} className={`w-6 h-6 mx-auto mb-2 ${selectedFormat === format.id ? 'text-black' : ''}`} />
                          <span className="text-lg font-bold block">{format.id}</span>
                          <span className={`text-xs ${selectedFormat === format.id ? 'text-black/70' : 'text-white/40'}`}>{format.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Render Status */}
              <AnimatedSection delay={0.2}>
                <div
                  className="border border-cyan-400/20 p-6 md:p-8"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 border border-cyan-400/50 flex items-center justify-center"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                      >
                        <Icon name="Activity" className="w-5 h-5 text-cyan-400" />
                      </div>
                      <h2 className="text-xl font-bold uppercase tracking-wider">Render Status</h2>
                    </div>
                    <div
                      className={`flex items-center gap-2 px-4 py-2 ${currentStatus.bg}`}
                      style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                    >
                      <Icon 
                        name={currentStatus.icon} 
                        className={`w-4 h-4 ${currentStatus.color} ${currentStatus.spin ? 'animate-spin' : ''} ${currentStatus.pulse ? 'animate-pulse' : ''}`} 
                      />
                      <span className={`text-xs uppercase tracking-wider font-bold ${currentStatus.color}`}>
                        {currentStatus.label}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/50 text-xs uppercase tracking-wider">Progress</span>
                      <span className="text-cyan-400 text-sm font-bold">{Math.min(100, Math.round(renderProgress))}%</span>
                    </div>
                    <div
                      className="h-3 bg-cyan-400/10 overflow-hidden"
                      style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}
                    >
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-cyan-300 transition-all duration-300"
                        style={{ width: `${Math.min(100, renderProgress)}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    {renderStatus === 'idle' || renderStatus === 'error' ? (
                      <button
                        onClick={handleStartRender}
                        className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-cyan-400 text-black font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:bg-cyan-300 hover:scale-[1.02] active:scale-95 group"
                        style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
                      >
                        <Icon name="Cpu" className="w-5 h-5" />
                        Start Render
                      </button>
                    ) : renderStatus === 'ready' ? (
                      <button
                        onClick={handleReset}
                        className="flex-1 flex items-center justify-center gap-3 px-6 py-4 border border-cyan-400/30 text-cyan-400 font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:border-cyan-400 hover:scale-[1.02] active:scale-95"
                        style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
                      >
                        <Icon name="RotateCcw" className="w-5 h-5" />
                        New Render
                      </button>
                    ) : (
                      <button
                        disabled
                        className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-white/10 text-white/30 font-bold uppercase tracking-wider text-sm cursor-not-allowed"
                        style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
                      >
                        <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                        Processing...
                      </button>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Download Panel */}
            <div className="lg:col-span-1">
              <AnimatedSection delay={0.3}>
                <div
                  className="border border-cyan-400/20 p-6 sticky top-28"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
                >
                  <h3 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
                    <Icon name="Download" className="w-5 h-5 text-cyan-400" />
                    Download
                  </h3>

                  {/* Preview Thumbnail */}
                  <div className="mb-6">
                    <div
                      className="relative aspect-square overflow-hidden border border-cyan-400/30"
                      style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop&auto=format"
                        alt="Preview thumbnail"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/400x400/000000/00FFFF?text=PREVIEW';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <span className="px-2 py-1 bg-cyan-400 text-black text-xs font-bold">{selectedRatio}</span>
                        <span className="px-2 py-1 bg-black/80 text-white text-xs">{selectedFormat}</span>
                      </div>
                    </div>
                  </div>

                  {/* File Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between py-2 border-b border-cyan-400/10">
                      <span className="text-white/50 text-xs uppercase tracking-wider">Ratio</span>
                      <span className="text-white font-bold text-sm">{selectedRatio}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-cyan-400/10">
                      <span className="text-white/50 text-xs uppercase tracking-wider">Resolution</span>
                      <span className="text-white font-bold text-sm">
                        {selectedResolution === 'custom' ? `${customResolution || '---'}px` : `${selectedResolution}p`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-cyan-400/10">
                      <span className="text-white/50 text-xs uppercase tracking-wider">Format</span>
                      <span className="text-white font-bold text-sm">{selectedFormat}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-cyan-400/10">
                      <span className="text-white/50 text-xs uppercase tracking-wider">Est. Size</span>
                      <span className="text-cyan-400 font-bold text-sm">{estimatedSize}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-white/50 text-xs uppercase tracking-wider">Background</span>
                      <span className="text-white font-bold text-sm capitalize">{backgroundColor}</span>
                    </div>
                  </div>

                  {/* Download Button */}
                  <button
                    onClick={handleDownload}
                    disabled={renderStatus !== 'ready'}
                    className={`w-full flex items-center justify-center gap-3 px-6 py-5 font-bold uppercase tracking-wider text-sm transition-all duration-300 ${
                      renderStatus === 'ready'
                        ? 'bg-cyan-400 text-black hover:bg-cyan-300 hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(0,255,255,0.4)]'
                        : 'bg-white/10 text-white/30 cursor-not-allowed'
                    }`}
                    style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
                  >
                    <Icon name="Download" className="w-6 h-6" />
                    DOWNLOAD
                  </button>

                  {renderStatus === 'ready' && (
                    <p className="text-center text-green-400/70 text-xs mt-4 flex items-center justify-center gap-2">
                      <Icon name="CheckCircle" className="w-4 h-4" />
                      Ready for download
                    </p>
                  )}

                  {renderStatus === 'idle' && (
                    <p className="text-center text-white/30 text-xs mt-4">
                      Start render to enable download
                    </p>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <section className="py-12">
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
                    <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Export Tips</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="flex items-start gap-3">
                        <Icon name="Instagram" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Instagram Feed</p>
                          <p className="text-white/40 text-xs">Use 4:5 ratio at 1080p</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Smartphone" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Stories/Reels</p>
                          <p className="text-white/40 text-xs">Use 9:16 ratio for vertical</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Monitor" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Desktop Wallpaper</p>
                          <p className="text-white/40 text-xs">Use 16:9 at 2160p (4K)</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Printer" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-white/80 text-sm font-medium">Print Quality</p>
                          <p className="text-white/40 text-xs">Use PNG at max resolution</p>
                        </div>
                      </div>
                    </div>
                  </div>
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

export default Export;