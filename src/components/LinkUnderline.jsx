import { Link } from 'react-router-dom';

const LinkUnderline = ({
  to,
  href,
  external = false,
  active = false,
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const classes = `link-underline-group relative inline-flex items-center gap-1.5 ${
    active ? 'link-underline-active' : ''
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className="link-underline-bar" />
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {content}
    </a>
  );
};

export default LinkUnderline;
