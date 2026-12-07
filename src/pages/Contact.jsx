import { useState, useRef } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Linkedin, AlertCircle, CheckCircle } from 'lucide-react';
import Section from '../components/Section';
import SEOHead from '../seo/SEOHead';
import { checkRateLimit } from '../utils/rateLimiter';
import ProtectedMailto from '../components/ProtectedMailto';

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

  const inputBaseClass =
    'w-full bg-cream border-b border-mist px-4 py-3.5 text-ink focus:outline-none focus:border-slate transition-colors duration-200 rounded-[2px] font-body text-[17px]';
  const errorClass = 'text-ink text-[14px] font-medium mt-2 block underline underline-offset-2';

  return (
    <Motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
      className="bg-cream text-ink min-h-screen"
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
              <span className="label block mb-6">Contact</span>
              <h1 className="font-display font-normal text-[clamp(48px,7vw,84px)] leading-[1.05] tracking-tight mb-6 text-ink">
                Get in Touch.
              </h1>
              <p className="text-slate text-[18px] md:text-[20px] font-body leading-[1.6] max-w-[45ch]">
                Whether you need immediate infringement enforcement or long-term portfolio strategy, our team is ready to secure your assets.
              </p>
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative pl-6 border-l border-mist">
                  <span className="label block mb-3">Contact Details</span>
                  <p className="font-body text-[17px] text-ink mb-2">+91 89106 40567</p>
                  <ProtectedMailto email="mrinjoypartners@gmail.com" className="font-body text-[17px] text-slate hover:text-ink underline underline-offset-4 mb-2 block" />
                  <ProtectedMailto email="anirbaandsarkar@gmail.com" className="font-body text-[17px] text-slate hover:text-ink underline underline-offset-4 block" />
                </div>

                <div className="relative pl-6 border-l border-mist">
                  <span className="label block mb-3">Working Hours</span>
                  <p className="font-body text-[17px] text-ink">Mon–Fri, 10AM–6PM IST</p>
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <a
                  href="#"
                  className="w-11 h-11 border border-mist flex items-center justify-center text-slate hover:bg-slate hover:text-cream hover:border-slate transition-colors duration-200 rounded-[2px]"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div>
            <div className="bg-sand border-t border-mist rounded-[2px] p-8 md:p-12">
              {formState === 'success' && (
                <div className="flex flex-col items-center justify-center text-center py-14">
                  <div className="w-14 h-14 rounded-[2px] bg-cream border border-mist flex items-center justify-center mb-6">
                    <CheckCircle size={28} className="text-slate" />
                  </div>
                  <h3 className="font-display font-normal text-[28px] text-ink mb-4">Thank You</h3>
                  <p className="text-slate text-[17px] font-body leading-[1.6] max-w-[40ch] mb-8">
                    Thank you. Your inquiry has been prepared successfully.
                  </p>
                  <button type="button" onClick={resetForm} className="btn-primary">
                    Send Another Message <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {formState === 'error' && (
                <div className="flex flex-col items-center justify-center text-center py-14">
                  <div className="w-14 h-14 rounded-[2px] bg-cream border border-mist flex items-center justify-center mb-6">
                    <AlertCircle size={28} className="text-ink" />
                  </div>
                  <h3 className="font-display font-normal text-[28px] text-ink mb-4">Something Went Wrong</h3>
                  <p className="text-slate text-[17px] font-body leading-[1.6] max-w-[40ch] mb-8">
                    Something went wrong. Please try again or contact us directly.
                  </p>
                  <button type="button" onClick={resetForm} className="btn-primary">
                    Try Again <ArrowRight size={16} />
                  </button>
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
                    <label htmlFor="contact-name" className="block label mb-2">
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
                      className={`${inputBaseClass} ${errors.name ? 'border-ink' : ''}`}
                    />
                    {errors.name && (
                      <span id="error-name" className={errorClass} role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-email" className="block label mb-2">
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
                        className={`${inputBaseClass} ${errors.email ? 'border-ink' : ''}`}
                      />
                      {errors.email && (
                        <span id="error-email" className={errorClass} role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block label mb-2">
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
                    <label htmlFor="contact-subject" className="block label mb-2">
                      Subject *
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      className={`${inputBaseClass} cursor-pointer ${errors.subject ? 'border-ink' : ''}`}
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
                    <label htmlFor="contact-message" className="block label mb-2">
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
                      className={`${inputBaseClass} resize-none ${errors.message ? 'border-ink' : ''}`}
                    />
                    <span id="message-hint" className="text-[14px] text-slate font-body mt-2 block">
                      {formData.message.length}/{MSG_MAX_LENGTH} characters (minimum {MSG_MIN_LENGTH})
                    </span>
                    {errors.message && (
                      <span id="error-message" className={errorClass} role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="border-t border-mist pt-5">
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
                        <div
                          className={`w-5 h-5 border rounded-[2px] ${
                            errors.consent ? 'border-ink' : 'border-slate'
                          } bg-cream peer-checked:bg-slate peer-checked:border-slate transition-colors duration-200 flex items-center justify-center peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-sand`}
                        >
                          {formData.consent && (
                            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" className="text-cream">
                              <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <span className="text-[15px] text-slate font-body leading-[1.5]">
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
                    <div className="text-ink text-[15px] font-medium text-center" role="alert">
                      {errors.form}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="btn-primary w-full !py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formState === 'loading' ? 'Sending...' : 'Send Message'}
                    {formState !== 'loading' && <ArrowRight size={16} />}
                  </button>

                  <p className="text-[14px] text-slate font-body text-center leading-relaxed pt-1">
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
