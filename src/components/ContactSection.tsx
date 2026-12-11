import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { downloadVerifiedResumePdf } from '../utils/resumePdf';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (values.message.trim().length < 15) {
    errors.message = 'Please share a bit more detail (at least 15 characters).';
  }
  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<FormValues | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const buildMailtoHref = (payload: FormValues) => {
    const subject = encodeURIComponent(`[Portfolio] ${payload.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${payload.name.trim()}\nEmail: ${payload.email.trim()}\n\n${payload.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    try {
      if (endpoint && endpoint.trim().length > 0) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });
        if (!response.ok) {
          throw new Error('Unable to send message right now.');
        }
        setLastSubmitted({ ...values });
        setValues(INITIAL_VALUES);
        setStatus('sent');
        setStatusMessage('Message delivered. Thank you for reaching out.');
      } else {
        // Static-host ready fallback: validate, confirm, and offer direct mail dispatch
        await new Promise((resolve) => window.setTimeout(resolve, 350));
        setLastSubmitted({ ...values });
        setValues(INITIAL_VALUES);
        setStatus('sent');
        setStatusMessage(
          `Your message is ready to send to ${PROFILE.email}. You can launch your mail client directly below or copy the email address.`
        );
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        `Could not reach the delivery endpoint. You can email ${PROFILE.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.07] bg-[#0D0D10] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline & Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-wide text-[#C8A26A] tabular-nums">
                06. Contact
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl lg:text-[2.6rem]">
                Have an interesting idea? Let&apos;s build something meaningful.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.72] text-[#A1A1AA]">
                Open to software engineering internships, collaborative web projects,
                hackathon teams, and thoughtful technical conversations.
              </p>

              {/* Direct Channels List */}
              <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {/* Email */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#71717A]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 block truncate text-sm font-medium text-[#F4F4F5] transition-colors hover:text-[#C8A26A]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-white/12 px-3 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A] whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C8A26A]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#71717A]">LinkedIn</p>
                    <p className="mt-1 truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#C8A26A]">
                      {PROFILE.linkedinHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#71717A] transition-colors group-hover:text-[#C8A26A]"
                    aria-hidden="true"
                  />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#71717A]">GitHub</p>
                    <p className="mt-1 truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#C8A26A]">
                      {PROFILE.githubHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#71717A] transition-colors group-hover:text-[#C8A26A]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Resume Download Button */}
            <div className="mt-8">
              <button
                type="button"
                onClick={downloadVerifiedResumePdf}
                className="inline-flex h-12 items-center gap-2.5 rounded-sm border border-[#C8A26A]/55 bg-[#111114] px-5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:bg-[#C8A26A] hover:text-[#0A0A0C] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-sm border border-white/[0.08] bg-[#111114] p-7 sm:p-10">
              {status === 'sent' && lastSubmitted ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <p className="font-mono text-xs text-[#C8A26A]">
                    Inquiry Prepared
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                    Thank you, {lastSubmitted.name}.
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#A1A1AA]">
                    {statusMessage}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={buildMailtoHref(lastSubmitted)}
                      className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#F4F4F5] px-5 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#C8A26A] whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setLastSubmitted(null);
                      }}
                      className="inline-flex h-11 items-center rounded-sm border border-white/15 px-5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        className="mt-2 h-11 w-full rounded-sm border border-white/12 bg-[#0A0A0C] px-4 text-sm text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#C8A26A] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@domain.com"
                        className="mt-2 h-11 w-full rounded-sm border border-white/12 bg-[#0A0A0C] px-4 text-sm text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#C8A26A] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Internship opportunity, collaboration, or project inquiry"
                      className="mt-2 h-11 w-full rounded-sm border border-white/12 bg-[#0A0A0C] px-4 text-sm text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#C8A26A] focus:outline-none"
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about what you are building or how we can work together."
                      className="mt-2 w-full rounded-sm border border-white/12 bg-[#0A0A0C] px-4 py-3 text-sm leading-relaxed text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#C8A26A] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && statusMessage && (
                    <p role="alert" className="text-xs text-rose-400">
                      {statusMessage}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#71717A]">
                      Direct response via {PROFILE.email}
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex h-12 items-center gap-2 rounded-sm bg-[#F4F4F5] px-6 text-sm font-semibold text-[#0A0A0C] transition-colors duration-150 hover:bg-[#C8A26A] disabled:opacity-60 whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
