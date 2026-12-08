import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import './sections.css';

// Plays on every full page load. onExit fires as the screen starts to leave.
export default function LoadingScreen({ logo, onExit }) {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const leave = () => setShow(false);
    const timer = setTimeout(leave, reduce ? 300 : 1600);
    window.addEventListener('keydown', leave);
    return () => { clearTimeout(timer); window.removeEventListener('keydown', leave); };
  }, [reduce]);

  useEffect(() => { if (!show) onExit?.(); }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {show && (
        <Motion.div
          className="loader"
          aria-hidden="true"
          onClick={() => setShow(false)}
          exit={reduce ? { opacity: 0 } : { y: '-100%' }}
          transition={{ duration: reduce ? 0.2 : 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="loader-frame">
            <i /><i /><i /><i />
            <Motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.2 : 0.6 }}
            >
              {logo}
            </Motion.div>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
