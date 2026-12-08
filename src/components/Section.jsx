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
        w-full py-[100px] md:py-[120px] px-6 md:px-12 lg:px-16
        ${borderTop ? 'border-t border-sand' : ''}
        ${borderBottom ? 'border-b border-sand' : ''}
        ${className}
      `}
      style={{
        ...(bg ? { backgroundColor: bg } : {}),
        ...style,
      }}
    >
      {fullWidth ? children : <div className="max-w-[1400px] mx-auto">{children}</div>}
    </Motion.section>
  );
};

export default Section;
