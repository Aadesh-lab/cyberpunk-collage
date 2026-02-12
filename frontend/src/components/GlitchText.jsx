import { useState, useEffect } from 'react';

const GlitchText = ({ text, className = '', as: Component = 'h1' }) => {
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Component
      className={`relative inline-block ${className}`}
      style={{ fontFamily: 'JetBrains Mono, monospace' }}
    >
      <span className="relative z-10">{text}</span>
      {glitchActive && (
        <>
          <span
            className="absolute top-0 left-0 text-cyan-400 opacity-80"
            style={{ transform: 'translate(-2px, -2px)', clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)' }}
          >
            {text}
          </span>
          <span
            className="absolute top-0 left-0 text-red-500 opacity-80"
            style={{ transform: 'translate(2px, 2px)', clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)' }}
          >
            {text}
          </span>
        </>
      )}
    </Component>
  );
};

export default GlitchText;