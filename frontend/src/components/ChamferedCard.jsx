const ChamferedCard = ({ children, className = '', glowOnHover = true }) => {
  return (
    <div
      className={`relative group ${className}`}
      style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
    >
      <div className="absolute inset-0 border border-cyan-400/30 group-hover:border-cyan-400 transition-colors duration-300" style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }} />
      {glowOnHover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-cyan-400/5 blur-xl" />
      )}
      <div className="relative bg-black/80 p-6" style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}>
        {children}
      </div>
    </div>
  );
};

export default ChamferedCard;