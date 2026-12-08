import { useState, useEffect, useRef } from 'react';
import RollButton from './RollButton';
import LinkUnderline from './LinkUnderline';
import { Logo } from './Logo';

const STORAGE_KEY = 'mrinjoy_disclaimer_accepted';

const confirmationItems = [
  'You are visiting of your own accord, and we have not solicited or invited you.',
  'Nothing here is legal advice. You will seek independent advice before acting.',
  'Using this site or contacting us through it does not by itself create a lawyer–client relationship.',
  'The firm is not liable for action taken in reliance on this site.',
];

const DisclaimerGate = ({ onAccept }) => {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem(STORAGE_KEY));
  const dialogRef = useRef(null);
  const firstFocusRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onAccept();
    }
  }, [visible, onAccept]);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      firstFocusRef.current?.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const handleAgree = () => {
    sessionStorage.setItem(STORAGE_KEY, 'true');
    setVisible(false);
    onAccept();
  };

  const handleDisagree = () => {
    window.location.href = 'https://google.com';
  };

  if (!visible) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-heading"
      className="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden bg-cream text-blue"
    >
      <main className="grid grid-cols-1 md:grid-cols-[2fr_3fr] min-h-screen w-full">
        {/* Left identity panel */}
        <aside className="bg-navy text-cream p-6 md:p-14 flex flex-col justify-between min-w-0">
          <div>
            <Logo variant="icon" size={44} inverted={true} className="mb-5" />
            <div className="font-display font-bold text-[clamp(32px,4vw,56px)] leading-[1.05] text-cream">
              MRINJOY
              <br />
              Partners
            </div>
          </div>
          <span className="hidden md:block type-body text-cream/85">
            Intellectual property law
          </span>
        </aside>

        {/* Right content panel */}
        <section className="px-6 py-8 md:py-14 md:px-[clamp(24px,7vw,112px)] self-center w-full min-w-0">
          <div className="max-w-[560px] text-left">
            <h1
              id="disclaimer-heading"
              className="type-h2 text-navy mb-6"
            >
              Before you continue
            </h1>

            <p className="type-body text-blue">
              The Bar Council of India does not permit advocates to solicit work or advertise. This website is for information only.
            </p>

            <p className="mt-6 type-body text-navy">
              By continuing, you confirm that:
            </p>

            <ol className="list-none p-0 mt-4 mb-6">
              {confirmationItems.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-5 py-[14px] border-t border-blue/25 type-body text-blue ${
                    i === confirmationItems.length - 1 ? 'border-b border-blue/25' : ''
                  }`}
                >
                  <span className="type-index text-navy shrink-0 pt-1">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <p className="type-body text-blue">
              Read our{' '}
              <LinkUnderline
                to="/privacy-policy"
                className="text-navy font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Privacy Policy
              </LinkUnderline>
              .
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <RollButton
                ref={firstFocusRef}
                variant="primary"
                onClick={handleAgree}
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                I agree and continue
              </RollButton>
              <RollButton
                variant="outline"
                onClick={handleDisagree}
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Leave site
              </RollButton>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DisclaimerGate;
