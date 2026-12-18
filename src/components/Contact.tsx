import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeading } from './SectionHeading';
import { SocialIcon } from './SocialIcon';
import { buildWhatsAppHref } from './WhatsAppFloat';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

export function Contact() {
  const { contact, socialLinks, whatsapp } = portfolioData;
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const githubSocial = socialLinks.find((s) => s.id === 'github');
  const linkedinSocial = socialLinks.find((s) => s.id === 'linkedin');
  const instagramSocial = socialLinks.find((s) => s.id === 'instagram');

  // Keep aria-invalid and aria-describedby synchronized after interaction
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const baseIds = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) baseIds.push(errorId);
      if (baseIds.length) {
        el.setAttribute('aria-describedby', baseIds.join(' '));
      } else {
        el.removeAttribute('aria-describedby');
      }
    };

    const announceFieldError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.trim();
      const errorText = errorEl.textContent?.trim() ?? '';
      clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText
            ? `${labelText}: ${errorText}`
            : errorText;
        }
      }, 450);
    };

    const syncField = (el: EventTarget | null, shouldAnnounce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceFieldError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
      } else {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        announced.delete(el);
      }
    };

    const applyFallbackValidity = (el: HTMLInputElement | HTMLTextAreaElement) => {
      if (supportsUserInvalid) return;
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) ?? { interacted: false, blurred: false };
        state.blurred = true;
        dirtyState.set(target, state);
        if (state.interacted) applyFallbackValidity(target);
      }
      syncField(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) ?? { interacted: false, blurred: false };
        state.interacted = true;
        dirtyState.set(target, state);
        if (state.blurred) applyFallbackValidity(target);
      }
      syncField(target, false);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        dirtyState.set(target, { interacted: true, blurred: true });
        applyFallbackValidity(target);
      }
      announced.add(target);
      syncField(target, false);
    };

    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncField(el, false);
        });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (
      contact.provider === 'web3forms' &&
      contact.web3formsAccessKey &&
      contact.web3formsAccessKey !== 'YOUR_WEB3FORMS_ACCESS_KEY'
    ) {
      setSubmitState({ status: 'submitting' });
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: contact.web3formsAccessKey,
            name,
            email,
            subject: `[Portfolio] ${subject}`,
            message,
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (res.ok && data.success) {
          form.reset();
          setSubmitState({
            status: 'success',
            message: 'Thank you! Your message has been sent to Mohd Yasin.',
          });
        } else {
          setSubmitState({
            status: 'error',
            message: data.message ?? 'Could not send message. Please try emailing directly.',
          });
        }
      } catch {
        setSubmitState({
          status: 'error',
          message: 'Network error while sending. You can reach out directly via email.',
        });
      }
      return;
    }

    if (contact.provider === 'formspree' && contact.formEndpoint.includes('formspree.io')) {
      setSubmitState({ status: 'submitting' });
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (res.ok) {
          form.reset();
          setSubmitState({
            status: 'success',
            message: 'Thank you! Your message has been delivered.',
          });
        } else {
          setSubmitState({
            status: 'error',
            message: 'Delivery failed. Please email directly instead.',
          });
        }
      } catch {
        setSubmitState({
          status: 'error',
          message: 'Network error. Please email directly instead.',
        });
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Hi Mohd Yasin,\n\nName: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitState({
      status: 'success',
      message:
        'Your email client has been opened with your message pre-filled to Mohd Yasin.',
    });
  };

  return (
    <section
      id="contact"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      {/* Polite live region for field validation announcements */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact & Collaboration"
          description={contact.availabilityText}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-4 min-w-0">
            <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-3.5">
              {/* Email Card + Copy + Direct mailto */}
              <div className="rounded-xl border border-slate-800/90 bg-slate-950/65 p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition-colors break-all"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400/45 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-400/55 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send Direct Email</span>
                </a>
              </div>

              {/* Instagram Card */}
              {instagramSocial && (
                <a
                  href={instagramSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 hover:border-cyan-400/45 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-400/25 text-cyan-300 group-hover:border-cyan-400/50 transition-colors">
                      <SocialIcon platform="instagram" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Instagram
                      </p>
                      <p className="text-sm font-semibold text-white group-hover:text-cyan-200 truncate">
                        {instagramSocial.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              )}

              {/* GitHub Card */}
              {githubSocial && (
                <a
                  href={githubSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 hover:border-cyan-400/45 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-400/25 text-blue-300 group-hover:text-cyan-300 transition-colors">
                      <SocialIcon platform="github" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        GitHub Profile
                      </p>
                      <p className="text-sm font-semibold text-white group-hover:text-cyan-200 truncate">
                        {githubSocial.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              )}

              {/* LinkedIn Card — configurable; shows Coming Soon until URL is provided */}
              {linkedinSocial && (
                linkedinSocial.comingSoon || !linkedinSocial.href ? (
                  <div
                    aria-label="LinkedIn profile coming soon"
                    className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-slate-800 bg-slate-950/45 p-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-400/20 text-blue-300/75">
                        <SocialIcon platform="linkedin" className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          LinkedIn Profile
                        </p>
                        <p className="text-sm font-medium text-slate-300">
                          Mohd Yasin
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-mono text-slate-400">
                      Coming Soon
                    </span>
                  </div>
                ) : (
                  <a
                    href={linkedinSocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 hover:border-cyan-400/45 hover:-translate-y-0.5 transition-all group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-400/25 text-blue-300 group-hover:text-cyan-300 transition-colors">
                        <SocialIcon platform="linkedin" className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          LinkedIn Profile
                        </p>
                        <p className="text-sm font-semibold text-white group-hover:text-cyan-200 truncate">
                          {linkedinSocial.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                )
              )}

              {/* WhatsApp Direct Card */}
              {whatsapp.enabled && (
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4 hover:border-emerald-400/50 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                        aria-hidden="true"
                      >
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.34 4.97L2 22l5.26-1.38a9.86 9.86 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.76 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1.01-.33-1.74-.65-3.06-1.32-5.06-4.42-5.21-4.62-.15-.2-1.24-1.65-1.24-3.15s.79-2.23 1.07-2.54c.28-.31.61-.39.81-.39h.59c.19 0 .44-.07.69.53.25.61.87 2.12.95 2.28.08.15.13.33.03.53-.1.2-.15.33-.31.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.2-.31.41-.26.69-.15.28.1 1.78.84 2.09.99.31.15.51.23.59.36.08.13.08.74-.16 1.42Z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-emerald-300/90">
                        WhatsApp Direct
                      </p>
                      <p className="text-sm font-semibold text-white group-hover:text-emerald-200 truncate">
                        {whatsapp.displayNumber}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-emerald-400/70 group-hover:text-emerald-300 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              )}

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-200">{contact.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="contact-name" className="text-sm font-medium text-slate-200">
                    Name
                  </label>
                  <span id="name-hint" className="text-xs text-slate-400 mt-0.5 mb-1.5">
                    Your full name (at least 2 characters)
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="e.g., Aarav Sharma"
                    aria-describedby="name-hint"
                    data-error="name-error"
                    className="form-field-input w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-colors"
                  />
                  <div
                    id="name-error"
                    className="error-msg items-center gap-1.5 mt-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter your name (at least 2 characters).</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="contact-email" className="text-sm font-medium text-slate-200">
                    Email
                  </label>
                  <span id="email-hint" className="text-xs text-slate-400 mt-0.5 mb-1.5">
                    Format: you@example.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-describedby="email-hint"
                    data-error="email-error"
                    className="form-field-input w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-colors"
                  />
                  <div
                    id="email-error"
                    className="error-msg items-center gap-1.5 mt-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter a valid email address in the format you@example.com.</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-subject" className="text-sm font-medium text-slate-200">
                  Subject
                </label>
                <span id="subject-hint" className="text-xs text-slate-400 mt-0.5 mb-1.5">
                  Internship inquiry, project collaboration, or general message
                </span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  placeholder="What would you like to discuss?"
                  aria-describedby="subject-hint"
                  data-error="subject-error"
                  className="form-field-input w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-colors"
                />
                <div
                  id="subject-error"
                  className="error-msg items-center gap-1.5 mt-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a subject (at least 3 characters).</span>
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-message" className="text-sm font-medium text-slate-200">
                  Message
                </label>
                <span id="message-hint" className="text-xs text-slate-400 mt-0.5 mb-1.5">
                  Share details (minimum 10 characters)
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Write your message here..."
                  aria-describedby="message-hint"
                  data-error="message-error"
                  className="form-field-input w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-colors resize-y"
                />
                <div
                  id="message-error"
                  className="error-msg items-center gap-1.5 mt-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a message of at least 10 characters.</span>
                </div>
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-cyan-500/30 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                <span className="text-xs font-mono text-slate-400">
                  {contact.provider === 'mailto'
                    ? 'Opens email client • API-ready'
                    : `Connected via ${contact.provider}`}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
