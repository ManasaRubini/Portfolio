import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/personalInfo';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle'); // idle | submitting | success | error | unconfigured
  const [feedback, setFeedback] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback selection copy
      const input = document.createElement('input');
      input.value = personalInfo.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
      setFeedback('');
    }
  };

  const buildEmailLinks = (values) => {
    const subjectText = values.subject.trim() || 'Portfolio Inquiry';
    const bodyText = `Hi Manasa,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\nEmail: ${values.email.trim()}`;
    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      personalInfo.email
    )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    return { mailto, gmail };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = personalInfo.contactFormEndpoint?.trim();
    if (!endpoint) {
      const { mailto } = buildEmailLinks(form);
      setSubmitState('mailto-ready');
      setFeedback(
        `Opening your email app addressed to ${personalInfo.email}. If it didn't open automatically, use Gmail in browser or copy the email address below.`
      );
      window.location.href = mailto;
      return;
    }

    setSubmitState('submitting');
    setFeedback('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitState('success');
      setFeedback('Your message has been sent successfully. Thank you for reaching out!');
      setForm(initialForm);
    } catch {
      setSubmitState('error');
      setFeedback(
        'Could not send your message right now. Please email directly at ' +
          personalInfo.email +
          '.'
      );
    }
  };

  const { mailto: mailtoComposeHref, gmail: gmailComposeHref } = buildEmailLinks(form);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[var(--border-subtle)] py-24 sm:py-28 lg:py-32"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-0 h-[360px] w-[520px] rounded-full blur-[120px]"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Meaningful"
          subtitle="Open to thoughtful conversations, collaborations, and opportunities in artificial intelligence, data science, and backend development."
          id="contact-heading"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Direct contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Email card with copy interaction */}
            <div className="portfolio-card rounded-3xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-soft)]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="mt-1 block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-soft)] sm:text-base"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email Me</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone & Location card */}
            <div className="portfolio-card space-y-5 rounded-3xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-soft)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Phone
                  </p>
                  <a
                    href={personalInfo.phoneHref}
                    className="mt-1 block text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-soft)] sm:text-base"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-soft)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)] sm:text-base">
                    {personalInfo.locationShort}
                  </p>
                </div>
              </div>
            </div>

            {/* Social profiles */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-medium text-[var(--text-primary)] hover:-translate-y-0.5"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-medium text-[var(--text-primary)] hover:-translate-y-0.5"
              >
                <Github className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Accessible Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="portfolio-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Write your message below and click Send Message to open it pre-filled directly to {personalInfo.email}.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Name <span className="text-[var(--accent-secondary)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Email <span className="text-[var(--accent-secondary)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Subject <span className="text-[var(--accent-secondary)]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Collaboration, project inquiry, or hello"
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Message <span className="text-[var(--accent-secondary)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me a little about what you'd like to discuss…"
                  className="w-full resize-none rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback states */}
              {submitState === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-600/25 bg-emerald-500/10 px-4 py-3 text-sm text-[var(--status-done-text)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-rose-400/35 bg-rose-500/12 px-4 py-3 text-sm text-[var(--text-primary)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {submitState === 'mailto-ready' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-3 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] px-4 py-3.5 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {feedback}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Gmail</span>
                    </a>
                    <a
                      href={mailtoComposeHref}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Default Mail App</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
