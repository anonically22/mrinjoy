import { useState, useRef } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, AlertCircle, CheckCircle } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { checkRateLimit } from '../utils/rateLimiter';
import ProtectedMailto from '../components/ProtectedMailto';
import MaskReveal from '../components/MaskReveal';
import RollButton from '../components/RollButton';

const MSG_MIN_LENGTH = 20;
const MSG_MAX_LENGTH = 2000;

const Contact = () => {
  const formRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Trademark',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [formState, setFormState] = useState('idle');
  const [honeypot, setHoneypot] = useState('');
  const lastSubmitRef = useRef(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Full Name is required.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject) {
      errs.subject = 'Please select a subject.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Message is required.';
    } else if (formData.message.trim().length < MSG_MIN_LENGTH) {
      errs.message = `Message must be at least ${MSG_MIN_LENGTH} characters.`;
    } else if (formData.message.trim().length > MSG_MAX_LENGTH) {
      errs.message = `Message must not exceed ${MSG_MAX_LENGTH} characters.`;
    }
    if (!formData.consent) {
      errs.consent = 'You must consent before submitting.';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (honeypot) return;

    const now = Date.now();
    if (now - lastSubmitRef.current < 5000) {
      setErrors({ form: 'Please wait a few seconds before submitting again.' });
      return;
    }

    const isAllowed = checkRateLimit('contact_form_limit', 2, 10 * 60 * 1000);
    if (!isAllowed) {
      setErrors({ form: 'Spam protection: Too many submissions. Please wait a few minutes before trying again.' });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setFormState('loading');
    lastSubmitRef.current = now;

    const subject = encodeURIComponent(`[Website Inquiry] ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );

    try {
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const toEmail = 'mrinjoypartners@gmail.com,anirbaandsarkar@gmail.com';
      if (isMobile) {
        window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;
      } else {
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${toEmail}&su=${subject}&body=${body}`, '_blank');
      }

      setTimeout(() => {
        setFormState('success');
      }, 600);
    } catch {
      setFormState('error');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Trademark',
      message: '',
      consent: false,
    });
    setErrors({});
    setFormState('idle');
  };

  // Form field rule darkens to navy on focus (200ms)
  const inputBaseClass =
    'w-full bg-cream border-b border-sand px-4 py-3.5 text-navy focus:outline-none focus:border-navy transition-colors duration-200 rounded-[2px] type-body';
  const errorClass = 'text-navy text-[14px] font-medium mt-2 block underline underline-offset-2';

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-navy min-h-screen"
    >
      <SEOHead
        title="Contact Us — MRINJOY Partners"
        description="Get in touch with MRINJOY Partners for trademark, patent, copyright, and IP consultation."
        path="/contact"
      />

      <Section className="min-h-[85vh] flex flex-col justify-center relative !pt-36 !pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left Column: Contact Info */}
          <div className="space-y-12">
            <div>
              <span className="type-eyebrow uppercase block mb-6 text-blue">Contact</span>
              <MaskReveal
                as="h1"
                mode="mount"
                className="type-display tracking-tight mb-6 text-navy"
                lines={[
                  <span key="touch">
                    Get in <span className="type-display-accent">Touch.</span>
                  </span>,
                ]}
              />
              <p className="type-lead text-blue max-w-[45ch]">
                Whether you need immediate infringement enforcement or long-term portfolio strategy, our team is ready to secure your assets.
              </p>
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative pl-6 border-l border-sand">
                  <span className="type-eyebrow uppercase block mb-3 text-blue">Contact Details</span>
                  <p className="type-body text-navy mb-2">+91 89106 40567</p>
                  <ProtectedMailto email="mrinjoypartners@gmail.com" className="type-body text-blue hover:text-navy underline underline-offset-4 mb-2 block" />
                  <ProtectedMailto email="anirbaandsarkar@gmail.com" className="type-body text-blue hover:text-navy underline underline-offset-4 block" />
                </div>

                <div className="relative pl-6 border-l border-sand">
                  <span className="type-eyebrow uppercase block mb-3 text-blue">Working Hours</span>
                  <p className="type-body text-navy">Mon–Fri, 10AM–6PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (bg-sand: navy text only for AA contrast) */}
          <div>
            <div className="bg-sand border-t border-navy rounded-[2px] p-8 md:p-12">
              {formState === 'success' && (
                <div className="flex flex-col items-center justify-center text-center py-14">
                  <div className="w-14 h-14 rounded-[2px] bg-cream border border-navy flex items-center justify-center mb-6">
                    <CheckCircle size={28} className="text-navy" />
                  </div>
                  <h3 className="type-h3 text-navy mb-4">Thank You</h3>
                  <p className="type-body text-navy max-w-[40ch] mb-8">
                    Thank you. Your inquiry has been prepared successfully.
                  </p>
                  <RollButton variant="primary" onClick={resetForm}>
                    Send Another Message <ArrowUpRight size={16} />
                  </RollButton>
                </div>
              )}

              {formState === 'error' && (
                <div className="flex flex-col items-center justify-center text-center py-14">
                  <div className="w-14 h-14 rounded-[2px] bg-cream border border-navy flex items-center justify-center mb-6">
                    <AlertCircle size={28} className="text-navy" />
                  </div>
                  <h3 className="type-h3 text-navy mb-4">Something Went Wrong</h3>
                  <p className="type-body text-navy max-w-[40ch] mb-8">
                    Something went wrong. Please try again or contact us directly.
                  </p>
                  <RollButton variant="primary" onClick={resetForm}>
                    Try Again <ArrowUpRight size={16} />
                  </RollButton>
                </div>
              )}

              {(formState === 'idle' || formState === 'loading') && (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="absolute -left-[9999px]" aria-hidden="true" tabIndex={-1}>
                    <label htmlFor="contact-website">Website</label>
                    <input
                      type="text"
                      id="contact-website"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="block type-eyebrow uppercase text-navy mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`${inputBaseClass} ${errors.name ? 'border-navy' : ''}`}
                    />
                    {errors.name && (
                      <span id="error-name" className={errorClass} role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-email" className="block type-eyebrow uppercase text-navy mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`${inputBaseClass} ${errors.email ? 'border-navy' : ''}`}
                      />
                      {errors.email && (
                        <span id="error-email" className={errorClass} role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block type-eyebrow uppercase text-navy mb-2">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block type-eyebrow uppercase text-navy mb-2">
                      Subject *
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      className={`${inputBaseClass} cursor-pointer ${errors.subject ? 'border-navy' : ''}`}
                    >
                      <option value="Trademark">Trademark Registration</option>
                      <option value="Patent">Patent Filing</option>
                      <option value="Copyright">Copyright Protection</option>
                      <option value="Design">Design Registration</option>
                      <option value="WebDev">Web Design &amp; Development</option>
                      <option value="General">General Query</option>
                    </select>
                    {errors.subject && (
                      <span className={errorClass} role="alert">
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block type-eyebrow uppercase text-navy mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'error-message' : 'message-hint'}
                      minLength={MSG_MIN_LENGTH}
                      maxLength={MSG_MAX_LENGTH}
                      className={`${inputBaseClass} resize-none ${errors.message ? 'border-navy' : ''}`}
                    />
                    <span id="message-hint" className="text-[14px] text-navy font-body mt-2 block">
                      {formData.message.length}/{MSG_MAX_LENGTH} characters (minimum {MSG_MIN_LENGTH})
                    </span>
                    {errors.message && (
                      <span id="error-message" className={errorClass} role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="border-t border-navy/30 pt-5">
                    <label htmlFor="contact-consent" className="flex items-start gap-3 cursor-pointer">
                      <div className="relative shrink-0 mt-1">
                        <input
                          type="checkbox"
                          id="contact-consent"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          required
                          aria-required="true"
                          aria-invalid={!!errors.consent}
                          aria-describedby={errors.consent ? 'error-consent' : undefined}
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 border border-navy rounded-[2px] bg-cream peer-checked:bg-navy peer-checked:border-navy transition-colors duration-200 flex items-center justify-center peer-focus-visible:ring-2 peer-focus-visible:ring-navy peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-sand">
                          {formData.consent && (
                            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" className="text-cream">
                              <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <span className="text-[15px] text-navy font-body leading-[1.5]">
                        I consent to MRINJOY Partners using my information to respond to my inquiry. *
                      </span>
                    </label>
                    {errors.consent && (
                      <span id="error-consent" className={errorClass} role="alert">
                        {errors.consent}
                      </span>
                    )}
                  </div>

                  {errors.form && (
                    <div className="text-navy text-[15px] font-medium text-center" role="alert">
                      {errors.form}
                    </div>
                  )}

                  <RollButton type="submit" variant="primary" disabled={formState === 'loading'} className="w-full !py-4">
                    {formState === 'loading' ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message <ArrowUpRight size={16} />
                      </>
                    )}
                  </RollButton>

                  <p className="text-[14px] text-navy font-body text-center leading-relaxed pt-1">
                    Your information is collected solely for responding to your inquiry and providing requested services.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>
    </Motion.main>
  );
};

export default Contact;
