const CornerMarkers = ({ tone = 'navy', className = '' }) => {
  const colorClass = tone === 'cream' ? 'bg-cream' : 'bg-navy';

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-4 md:inset-6 ${className}`}>
      <span className={`absolute top-0 left-0 w-1.5 h-1.5 ${colorClass}`} />
      <span className={`absolute top-0 right-0 w-1.5 h-1.5 ${colorClass}`} />
      <span className={`absolute bottom-0 left-0 w-1.5 h-1.5 ${colorClass}`} />
      <span className={`absolute bottom-0 right-0 w-1.5 h-1.5 ${colorClass}`} />
    </div>
  );
};

export default CornerMarkers;
