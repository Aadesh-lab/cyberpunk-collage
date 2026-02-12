import { Link } from 'react-router-dom';
import Icon from './Icon';

const ControlsBar = ({ currentCount, maxFiles, onClearAll }) => {
  const hasFiles = currentCount > 0;

  return (
    <div
      className="sticky bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-sm border-t border-cyan-400/20"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-white/70 text-sm uppercase tracking-wider">
                Files Selected
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 text-2xl font-bold">{currentCount}</span>
              <span className="text-white/30">/</span>
              <span className="text-white/50 text-lg">{maxFiles}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onClearAll}
              disabled={!hasFiles}
              className={`flex items-center gap-2 px-6 py-3 border text-sm uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                hasFiles
                  ? 'border-red-500/50 text-red-400 hover:border-red-500 hover:bg-red-500/10'
                  : 'border-white/10 text-white/30 cursor-not-allowed'
              }`}
              style={{
                clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'
              }}
            >
              <Icon name="Trash2" className="w-4 h-4" />
              Clear All
            </button>

            <Link
              to={hasFiles ? '/layout' : '#'}
              onClick={(e) => !hasFiles && e.preventDefault()}
              className={`relative group flex items-center gap-3 px-8 py-3 text-sm uppercase tracking-wider font-bold transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                hasFiles
                  ? 'bg-cyan-400 text-black hover:bg-cyan-300'
                  : 'bg-white/10 text-white/30 cursor-not-allowed'
              }`}
              style={{
                clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))'
              }}
            >
              {hasFiles && (
                <span className="absolute inset-0 bg-white/30 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              )}
              <span className="relative">Continue to Layout</span>
              <Icon name="ArrowRight" className="w-4 h-4 relative group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>

        {hasFiles && (
          <div className="mt-3">
            <div className="h-1 bg-cyan-400/10 overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 4px) 100%, 4px 100%)' }}>
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-cyan-300 transition-all duration-500"
                style={{ width: `${(currentCount / maxFiles) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlsBar;