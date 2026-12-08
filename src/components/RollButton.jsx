import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const RollButton = forwardRef(({
  to,
  href,
  type = 'button',
  variant = 'primary', // 'primary' | 'outline'
  className = '',
  children,
  external = false,
  disabled = false,
  onClick,
  ...rest
}, ref) => {
  const variantClass = variant === 'outline' ? 'roll-btn--outline' : 'roll-btn--primary';
  const classes = `roll-btn ${variantClass} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`;

  const inner = (
    <>
      <span aria-hidden="true" className="roll-btn-fill" />
      <span className="roll-btn-track">
        <span className="roll-btn-label roll-btn-label--main">{children}</span>
        <span aria-hidden="true" className="roll-btn-label roll-btn-label--copy">
          {children}
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} onClick={onClick} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
      {inner}
    </button>
  );
});

RollButton.displayName = 'RollButton';

export default RollButton;
