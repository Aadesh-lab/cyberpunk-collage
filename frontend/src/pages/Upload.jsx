import { useState, useCallback } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScanlineOverlay from '../components/ScanlineOverlay';
import AnimatedSection from '../components/AnimatedSection';
import DropZone from '../components/DropZone';
import ImageCard from '../components/ImageCard';
import ControlsBar from '../components/ControlsBar';
import Icon from '../components/Icon';

const Upload = () => {
  const [files, setFiles] = useState([]);
  const [replaceId, setReplaceId] = useState(null);
  const maxFiles = 50;

  const generateId = () => Math.random().toString(36).substring(2, 11);

  const createFileObject = (file) => ({
    id: generateId(),
    file,
    name: file.name,
    size: file.size,
    type: file.type,
    preview: URL.createObjectURL(file),
    uploadedAt: new Date().toISOString()
  });

  const handleFilesAdded = useCallback((newFiles) => {
    if (replaceId) {
      const fileToReplace = files.find(f => f.id === replaceId);
      if (fileToReplace) {
        URL.revokeObjectURL(fileToReplace.preview);
      }
      
      setFiles(prev => prev.map(f => 
        f.id === replaceId ? { ...createFileObject(newFiles[0]), id: replaceId } : f
      ));
      setReplaceId(null);
    } else {
      const newFileObjects = newFiles.map(createFileObject);
      setFiles(prev => [...prev, ...newFileObjects].slice(0, maxFiles));
    }
  }, [replaceId, files]);

  const handleRemove = useCallback((id) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== id);
    });
  }, []);

  const handleReplace = useCallback((id) => {
    setReplaceId(id);
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.jpg,.jpeg,.png,.webp';
    input.onchange = (e) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFilesAdded([e.target.files[0]]);
      }
    };
    input.click();
  }, [handleFilesAdded]);

  const handleClearAll = useCallback(() => {
    files.forEach(f => URL.revokeObjectURL(f.preview));
    setFiles([]);
  }, [files]);

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <ScanlineOverlay />
      <Header />

      <main className="pt-24 pb-32">
        {/* Hero Header */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=400&fit=crop&auto=format"
              alt="Digital matrix background"
              className="w-full h-full object-cover opacity-10"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x400/000000/00FFFF?text=UPLOAD';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <AnimatedSection>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  <span className="text-cyan-400 text-xs uppercase tracking-[0.3em]">// UPLOAD MODULE</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight">
                UPLOAD <span className="text-cyan-400">IMAGES</span>
              </h1>
              <p className="text-white/50 text-lg md:text-xl max-w-2xl mt-4">
                Drag and drop up to 50 images to begin the glitch transformation process.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Uploader Section */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection delay={0.2}>
              <DropZone
                onFilesAdded={handleFilesAdded}
                currentCount={files.length}
                maxFiles={maxFiles}
              />
            </AnimatedSection>
          </div>
        </section>

        {/* Preview Grid Section */}
        {files.length > 0 && (
          <section className="py-8 md:py-12">
            <div className="container mx-auto px-4 md:px-6">
              <AnimatedSection delay={0.1}>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 border border-cyan-400/50 flex items-center justify-center"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                    >
                      <Icon name="Images" className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wider">
                        Preview Grid
                      </h2>
                      <p className="text-white/40 text-sm">
                        {files.length} {files.length === 1 ? 'image' : 'images'} ready for processing
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-3 text-white/30 text-xs uppercase tracking-wider">
                    <Icon name="Info" className="w-4 h-4" />
                    <span>Hover to manage</span>
                  </div>
                </div>
              </AnimatedSection>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {files.map((file, index) => (
                  <AnimatedSection key={file.id} delay={index * 0.05}>
                    <ImageCard
                      file={file}
                      onRemove={handleRemove}
                      onReplace={handleReplace}
                    />
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Empty State */}
        {files.length === 0 && (
          <section className="py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
              <AnimatedSection delay={0.3}>
                <div className="text-center">
                  <div
                    className="w-24 h-24 mx-auto border border-cyan-400/20 flex items-center justify-center mb-6"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                  >
                    <Icon name="ImagePlus" className="w-12 h-12 text-cyan-400/30" />
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-wider text-white/50 mb-2">
                    No Images Yet
                  </h3>
                  <p className="text-white/30 text-sm max-w-md mx-auto">
                    Upload your first image to see the preview grid. You can upload up to 50 images at once.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </section>
        )}

        {/* Tips Section */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatedSection delay={0.4}>
              <div
                className="border border-cyan-400/20 p-6 md:p-8"
                style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 border border-cyan-400/50 flex items-center justify-center flex-shrink-0"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                  >
                    <Icon name="Lightbulb" className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-wider mb-3">Pro Tips</h3>
                    <ul className="space-y-2 text-white/50 text-sm">
                      <li className="flex items-start gap-2">
                        <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>Use high-resolution images for best glitch effect quality</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>Images with high contrast produce more dramatic glitch effects</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon name="ChevronRight" className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>Portrait and landscape orientations are both supported</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <ControlsBar
        currentCount={files.length}
        maxFiles={maxFiles}
        onClearAll={handleClearAll}
      />

      <Footer />
    </div>
  );
};

export default Upload;