import { useState, useRef, useCallback } from 'react';
import Icon from './Icon';

const DropZone = ({ onFilesAdded, currentCount, maxFiles }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  const inputRef = useRef(null);

  const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  const validateFiles = useCallback((files) => {
    const validFiles = [];
    const remainingSlots = maxFiles - currentCount;

    for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
      const file = files[i];
      if (acceptedTypes.includes(file.type)) {
        validFiles.push(file);
      }
    }

    return validFiles;
  }, [currentCount, maxFiles]);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter((prev) => prev + 1);
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragActive(true);
    }
  }, []);

  const handleDragOut = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter((prev) => {
      const newCounter = prev - 1;
      if (newCounter === 0) {
        setIsDragActive(false);
      }
      return newCounter;
    });
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    setDragCounter(0);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const validFiles = validateFiles(Array.from(e.dataTransfer.files));
      if (validFiles.length > 0) {
        onFilesAdded(validFiles);
      }
    }
  }, [validateFiles, onFilesAdded]);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const validFiles = validateFiles(Array.from(e.target.files));
      if (validFiles.length > 0) {
        onFilesAdded(validFiles);
      }
    }
    e.target.value = '';
  };

  const isDisabled = currentCount >= maxFiles;

  return (
    <div
      className={`relative group cursor-pointer transition-all duration-500 ${
        isDisabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      onDragEnter={!isDisabled ? handleDragIn : undefined}
      onDragLeave={!isDisabled ? handleDragOut : undefined}
      onDragOver={!isDisabled ? handleDrag : undefined}
      onDrop={!isDisabled ? handleDrop : undefined}
      onClick={!isDisabled ? handleClick : undefined}
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleInputChange}
        className="hidden"
        disabled={isDisabled}
      />

      <div
        className={`relative border-2 border-dashed p-12 md:p-16 transition-all duration-500 ${
          isDragActive
            ? 'border-cyan-400 bg-cyan-400/10'
            : 'border-cyan-400/30 hover:border-cyan-400/60 bg-black/30'
        }`}
        style={{
          clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))'
        }}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDragActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
          }`}
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0, 255, 255, 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />

        <div className="relative flex flex-col items-center text-center">
          <div
            className={`w-20 h-20 border-2 flex items-center justify-center mb-6 transition-all duration-500 ${
              isDragActive
                ? 'border-cyan-400 shadow-[0_0_30px_rgba(0,255,255,0.5)]'
                : 'border-cyan-400/50 group-hover:border-cyan-400'
            }`}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)'
            }}
          >
            <Icon
              name={isDragActive ? 'Download' : 'Upload'}
              className={`w-10 h-10 transition-all duration-300 ${
                isDragActive ? 'text-cyan-400 animate-bounce' : 'text-cyan-400/70 group-hover:text-cyan-400'
              }`}
            />
          </div>

          <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider text-white mb-3">
            {isDragActive ? 'DROP FILES HERE' : 'DRAG & DROP'}
          </h3>
          <p className="text-white/50 text-sm mb-4">
            or click to browse your files
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="px-3 py-1 border border-cyan-400/30 text-cyan-400/70">JPG</span>
            <span className="px-3 py-1 border border-cyan-400/30 text-cyan-400/70">PNG</span>
            <span className="px-3 py-1 border border-cyan-400/30 text-cyan-400/70">WEBP</span>
          </div>

          {isDisabled && (
            <p className="mt-4 text-red-400 text-sm uppercase tracking-wider">
              Maximum files reached
            </p>
          )}
        </div>
      </div>

      <div
        className="absolute -inset-px pointer-events-none"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))',
          boxShadow: isDragActive
            ? '0 0 40px rgba(0, 255, 255, 0.4), inset 0 0 40px rgba(0, 255, 255, 0.1)'
            : '0 0 20px rgba(0, 255, 255, 0.1)'
        }}
      />
    </div>
  );
};

export default DropZone;