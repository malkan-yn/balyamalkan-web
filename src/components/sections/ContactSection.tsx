import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { profile } from '../../data/profile';
import type { SocialLink } from '../../types';
import type { UIStrings } from '../../i18n/translations';
import { MagneticButton } from '../ui/MagneticButton';

interface ContactSectionProps {
  strings: UIStrings['contact'];
}

const socialIcons: Record<SocialLink['id'], typeof Github> = {
  github: Github,
  instagram: Instagram,
  dicoding: Award,
  whatsapp: MessageCircle,
};

export function ContactSection({ strings }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard might be restricted
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: strings.errorRequired });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus({ type: 'error', text: strings.errorEmail });
      return;
    }

    const finalSubject = subject.trim() || `Portofolio Inquiry dari ${name.trim()}`;

    if (web3FormsKey) {
      setSubmitting(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: name.trim(),
            email: email.trim(),
            subject: finalSubject,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({ type: 'success', text: strings.successMessage });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus({ type: 'error', text: strings.mailtoFallbackNote });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (formspreeEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: finalSubject,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({ type: 'success', text: strings.successMessage });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus({ type: 'error', text: strings.mailtoFallbackNote });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const body = `Nama: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;
    setStatus({
      type: 'success',
      text: `${strings.successMessage} ${strings.mailtoFallbackNote}`,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="h-[3px] w-7 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_rgba(255,90,31,0.75)]" />
            <p className="font-sans text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase text-[#FF5A1F]">
              {strings.eyebrow}
            </p>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl text-white max-w-4xl">
            {strings.heading}
          </h2>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
            {strings.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              data-cursor="view"
              className="group inline-flex flex-wrap items-center gap-3 text-xl sm:text-3xl font-bold text-white hover:text-[#FF5A1F] transition-colors break-all"
            >
              <Mail className="h-6 w-6 text-[#FF5A1F] shrink-0" />
              <span className="underline decoration-white/25 underline-offset-8 group-hover:decoration-[#FF5A1F]">
                {profile.email}
              </span>
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Salin alamat email"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#A1A1A1] transition-colors hover:border-[#FF5A1F] hover:text-white"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  <span className="text-[#FF5A1F]">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="glass-panel lg:col-span-7 relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF5A1F]/65 to-transparent"
            />
            <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-6">
              {strings.formTitle}
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#A1A1A1] mb-2"
                  >
                    {strings.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={strings.namePlaceholder}
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:bg-white/[0.06]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#A1A1A1] mb-2"
                  >
                    {strings.emailLabel} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={strings.emailPlaceholder}
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:bg-white/[0.06]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-[#A1A1A1] mb-2"
                >
                  {strings.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={strings.subjectPlaceholder}
                  className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:bg-white/[0.06]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#A1A1A1] mb-2"
                >
                  {strings.messageLabel} *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={strings.messagePlaceholder}
                  className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:bg-white/[0.06] resize-y"
                />
              </div>

              {status && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-[#FF5A1F]/45 bg-[#FF5A1F]/10 px-4 py-3 text-xs sm:text-sm text-white"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#FF5A1F] shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              <MagneticButton type="submit" disabled={submitting} variant="orange">
                {submitting ? strings.submittingButton : strings.submitButton}
              </MagneticButton>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-panel lg:col-span-5 relative overflow-hidden rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F] mb-5">
                {strings.socialsLabel}
              </p>

              <div className="space-y-3">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition-all hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0A0A0A] hover:shadow-[0_0_24px_rgba(255,90,31,0.32)]"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[#FF5A1F] group-hover:text-[#0A0A0A] transition-colors" />
                        <div>
                          <div className="text-sm font-bold text-white group-hover:text-[#0A0A0A]">
                            {social.label}
                          </div>
                          <div className="font-mono text-xs text-[#A1A1A1] group-hover:text-[#0A0A0A]/80">
                            {social.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#A1A1A1] group-hover:text-[#0A0A0A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 font-mono text-xs text-[#A1A1A1]">
              {profile.school} &bull; {profile.location}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
