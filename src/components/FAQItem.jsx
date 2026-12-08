import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const FAQItem = ({ faq, index, isOpen, onToggle, onNavy = false }) => {
  const shouldReduceMotion = useReducedMotion();
  const displayIndex = typeof index === 'number' ? (index + 1).toString().padStart(2, '0') : null;
  const ruleClass = onNavy ? 'border-cream/25 hover:border-cream' : 'border-blue/25 hover:border-navy';
  const titleClass = onNavy ? 'text-cream group-hover:text-cream/85 group-focus-visible:text-cream/85' : 'text-navy group-hover:text-blue group-focus-visible:text-blue';
  const bodyClass = onNavy ? 'text-cream/85' : 'text-blue';
  const iconClass = onNavy ? 'text-cream' : 'text-navy';

  return (
    <div className={`border-t ${ruleClass} transition-colors duration-300 w-full text-left`}>
      <button
        type="button"
        className={`w-full flex items-start gap-4 sm:gap-10 py-7 cursor-pointer text-left group focus-visible:outline-2 focus-visible:outline-offset-2 ${onNavy ? 'focus-visible:outline-cream' : 'focus-visible:outline-navy'}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {displayIndex && (
          <span className={`type-index ${bodyClass} shrink-0 pt-2 w-8`}>
            {displayIndex}
          </span>
        )}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-4 w-full">
            <h3 className={`type-h3 ${titleClass} transition-colors duration-300`}>
              {faq.q}
            </h3>
            <span
              aria-hidden="true"
              className={`relative w-4 h-4 shrink-0 flex items-center justify-center ${iconClass}`}
            >
              <span className="absolute w-4 h-[1.5px] bg-current" />
              <span
                className={`absolute h-4 w-[1.5px] bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'rotate-90 scale-y-0 opacity-0' : 'rotate-0 scale-y-100 opacity-100'
                }`}
              />
            </span>
          </div>
          <AnimatePresence initial={false}>
            {isOpen && (
              <Motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: EASE }}
                className="overflow-hidden"
              >
                <p className={`pt-4 pb-1 type-body ${bodyClass} max-w-[65ch]`}>
                  {faq.a}
                </p>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>
    </div>
  );
};

export default FAQItem;
