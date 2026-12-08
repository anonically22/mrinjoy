const Monogram = ({ size = 48, className = '', inverted = false }) => {
  const mainColor = inverted ? '#F5EFE7' : 'currentColor';
  const accentColor = inverted ? 'rgba(245, 239, 231, 0.7)' : 'var(--color-blue)';

  return (
    <svg
      width={size}
      height={(size * 60) / 64}
      viewBox="18 20 64 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M38 24H43V76H22V60H35V64.5H26.5V71.5H38V24Z" fill={mainColor} />
      <path d="M38 24C36.5 35.5 31 43.5 22 47.5V52.5C29.5 49.5 34.5 44.5 38 38V24Z" fill={mainColor} />
      <rect x="24.5" y="49.5" width="2.5" height="10.5" fill={mainColor} />
      <rect x="31.5" y="43.5" width="2.5" height="16.5" fill={mainColor} />
      <path d="M42.5 24L50.5 34L58.5 24H63V46.5H58.5V31.5L50.5 41.5L42.5 31.5V24Z" fill={mainColor} />
      <path d="M42.5 24C49.5 41.5 61.5 51.5 78 51.5V56.5C59.5 56.5 47.5 46.5 42.5 32.5V24Z" fill={mainColor} />
      <rect x="46.5" y="40" width="2.5" height="20" fill={mainColor} />
      <rect x="52.5" y="47.5" width="2.5" height="12.5" fill={mainColor} />
      <rect x="58.5" y="54.5" width="4.5" height="5.5" fill={mainColor} />
      <path d="M43 60H78V76H58.5V67H63V71.5H73.5V64.5H43V60Z" fill={mainColor} />
      <circle cx="71.5" cy="38.5" r="4.5" fill={accentColor} />
    </svg>
  );
};

const LogoText = ({ horizontal, inverted, hideText }) => {
  if (hideText) return null;

  return (
    <div
      className={`flex flex-col ${
        horizontal ? 'items-start justify-center ml-4' : 'items-center mt-3'
      } whitespace-nowrap`}
    >
      <span
        className={`font-display font-semibold text-[1.25em] tracking-wide leading-none ${
          inverted ? 'text-cream' : 'text-navy'
        }`}
      >
        MRINJOY
      </span>
      <span
        className={`type-eyebrow uppercase text-[0.65em] tracking-[0.2em] leading-none mt-1 ${
          inverted ? 'text-cream/80' : 'text-blue'
        }`}
      >
        PARTNERS
      </span>
    </div>
  );
};

export const Logo = ({ variant = 'primary', size = 48, className = '', inverted = false, hideText = false }) => {
  if (variant === 'icon') {
    return <Monogram size={size} className={className} inverted={inverted} />;
  }

  if (variant === 'horizontal') {
    return (
      <div className={`flex items-center ${className}`}>
        <Monogram size={size} className={inverted ? 'text-cream' : 'text-navy'} inverted={inverted} />
        {!hideText && <div className={`w-px h-8 ml-4 ${inverted ? 'bg-cream/25' : 'bg-blue/25'}`} />}
        <LogoText horizontal={true} inverted={inverted} hideText={hideText} />
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <Monogram size={size} className={inverted ? 'text-cream' : 'text-navy'} inverted={inverted} />
      <LogoText horizontal={false} inverted={inverted} hideText={hideText} />
    </div>
  );
};

export const MPLogo = ({ size }) => <Logo variant="icon" size={size} />;
