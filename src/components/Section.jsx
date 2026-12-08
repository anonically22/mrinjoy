import { motion as Motion, useReducedMotion } from 'framer-motion';

const Section = ({
  children,
  className = '',
  id = '',
  borderTop = false,
  borderBottom = false,
  bg = '',
  fullWidth = false,
  style = {},
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.section
      id={id}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`
        w-full py-[100px] md:py-[120px]
        ${borderTop ? 'border-t border-blue/25' : ''}
        ${borderBottom ? 'border-b border-blue/25' : ''}
        ${className}
      `}
      style={{
        ...(bg ? { backgroundColor: bg } : {}),
        ...style,
      }}
    >
      {fullWidth ? children : <div className="wrap">{children}</div>}
    </Motion.section>
  );
};

export default Section;
