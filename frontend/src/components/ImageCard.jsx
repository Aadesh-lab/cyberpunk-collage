import { useState } from 'react';
import Icon from './Icon';

const ImageCard = ({ file, onRemove, onReplace }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const truncateFileName = (name, maxLength = 20) => {
    if (name.length <= maxLength) return name;
    const ext = name.split('.').pop();
    const nameWithoutExt = name.slice(0, name.lastIndexOf('.'));
    const truncated = nameWithoutExt.slice(0, maxLength - ext.length - 4) + '...';
    return `${truncated}.${ext}`;
  };

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <div
        className="relative overflow-hidden border border-cyan-400/30 group-hover:border-cyan-400 transition-all duration-300"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
          borderRadius: '8px'
        }}
      >
        <div className="aspect-square bg-black/50 overflow-hidden">
          {file.preview && !imageError ? (
            <img
              src={file.preview}
              alt={file.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-cyan-950/20">
              <Icon name="ImageOff" className="w-12 h-12 text-cyan-400/30" />
            </div>
          )}
        </div>

        <div
          className={`absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button
            onClick={() => onReplace(file.id)}
            className="flex items-center gap-2 px-4 py-2 border border-cyan-400 text-cyan-400 text-xs uppercase tracking-wider hover:bg-cyan-400 hover:text-black active:scale-95 transition-all duration-300"
            style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
          >
            <Icon name="RefreshCw" className="w-3 h-3" />
            Replace
          </button>
          <button
            onClick={() => onRemove(file.id)}
            className="flex items-center gap-2 px-4 py-2 border border-red-500 text-red-500 text-xs uppercase tracking-wider hover:bg-red-500 hover:text-black active:scale-95 transition-all duration-300"
            style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
          >
            <Icon name="Trash2" className="w-3 h-3" />
            Remove
          </button>
        </div>

        <div className="absolute inset-0 pointer-events-none border border-cyan-400/0 group-hover:border-cyan-400/50 group-hover:shadow-[inset_0_0_20px_rgba(0,255,255,0.1)] transition-all duration-500" style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))', borderRadius: '8px' }} />
      </div>

      <div className="mt-3 px-1">
        <p className="text-white/80 text-xs truncate" title={file.name}>
          {truncateFileName(file.name)}
        </p>
        <p className="text-cyan-400/60 text-[10px] uppercase tracking-wider mt-1">
          {formatFileSize(file.size)}
        </p>
      </div>
    </div>
  );
};

export default ImageCard;