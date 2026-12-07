import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ faq, index, isOpen, onToggle }) => {
  const shouldReduceMotion = useReducedMotion();
  const displayIndex = typeof index === 'number' ? (index + 1).toString().padStart(2, '0') : null;

  return (
    <div className="border-t border-mist group hover:border-slate transition-colors duration-200 w-full text-left">
      <button
        type="button"
        className="w-full flex items-start gap-4 sm:gap-10 py-7 cursor-pointer text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {displayIndex && (
          <span className="font-body text-[14px] font-medium text-slate shrink-0 pt-1 w-8">
            {displayIndex}
          </span>
        )}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-4 w-full">
            <h3 className="font-display font-normal text-[21px] md:text-[24px] leading-[1.3] text-ink group-hover:text-slate transition-colors duration-200">
              {faq.q}
            </h3>
            <ChevronDown
              size={18}
              className={`shrink-0 text-slate transition-transform duration-200 ${isOpen ? 'rotate-180 text-ink' : ''}`}
            />
          </div>
          <AnimatePresence initial={false}>
            {isOpen && (
              <Motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <p className="pt-4 pb-1 text-[17px] leading-[1.6] text-slate font-body max-w-[65ch]">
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
