import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

interface FormState {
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

const CURRENT_YEAR = new Date().getFullYear();

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const { profile } = portfolioData;

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const contactCards = [
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      copyValue: profile.email,
      icon: Mail,
      href: profile.email.startsWith('[') ? undefined : `mailto:${profile.email}`,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: profile.phone,
      copyValue: profile.phone,
      icon: Phone,
      href: profile.phone.startsWith('[') ? undefined : `tel:${profile.phone}`,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: `github.com/${profile.githubHandle}`,
      copyValue: profile.githubUrl,
      icon: GitHubIcon,
      href: profile.githubUrl,
    },
    {
      id: 'location',
      label: 'Location',
      value: profile.location,
      copyValue: profile.location,
      icon: MapPin,
      href: undefined,
    },
  ];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Clipboard fallback not strictly needed in modern browsers
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setToastMessage(`Thanks ${form.name.trim()}! Your message has been prepared.`);
    setForm(initialForm);

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <>
      <section id="contact" className="cv-auto py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-[#38BDF8]">
              05 // Get In Touch
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
              Contact
            </h2>
            <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Interested in collaborating on web platforms, WebAR interfaces, or IoT prototypes? Copy a direct channel or send a message below.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Contact Cards */}
            <div className="space-y-3.5 lg:col-span-5">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const isCopied = copiedId === card.id;
                return (
                  <div
                    key={card.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-zinc-700"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          {card.label}
                        </div>
                        {card.href ? (
                          <a
                            href={card.href}
                            target={card.id === 'github' ? '_blank' : undefined}
                            rel={card.id === 'github' ? 'noopener noreferrer' : undefined}
                            className="block truncate text-sm font-medium text-zinc-900 hover:text-sky-600 dark:text-zinc-100 dark:hover:text-[#38BDF8]"
                          >
                            {card.value}
                          </a>
                        ) : (
                          <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {card.value}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(card.id, card.copyValue)}
                      aria-label={`Copy ${card.label}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition hover:border-[#38BDF8] hover:text-sky-600 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              {/* LinkedIn quick card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-[#27272A] dark:bg-[#121216]">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:border-[#818CF8]/30 dark:bg-[#818CF8]/10 dark:text-[#818CF8]">
                    <LinkedInIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      LinkedIn
                    </div>
                    <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {profile.linkedinDisplay}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('linkedin', profile.linkedinUrl)}
                  aria-label="Copy LinkedIn URL"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition hover:border-[#818CF8] hover:text-indigo-600 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-[#818CF8] dark:hover:text-[#818CF8]"
                >
                  {copiedId === 'linkedin' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#27272A] dark:bg-[#121216]"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#38BDF8] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-600"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#38BDF8] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-600"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project collaboration, internship, or inquiry"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#38BDF8] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-600"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#38BDF8] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-600"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  Client-side validated form · Instant confirmation
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="no-print border-t border-zinc-200/80 bg-zinc-50 py-8 dark:border-[#27272A] dark:bg-[#09090B]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
          <p className="font-mono">
            &copy; {CURRENT_YEAR} {profile.name} · {profile.location}
          </p>
          <div className="flex items-center gap-4 font-mono">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-sky-600 dark:hover:text-[#38BDF8]"
            >
              GitHub
            </a>
            <a href="#about" className="transition hover:text-sky-600 dark:hover:text-[#38BDF8]">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      {/* Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-xl dark:bg-[#121216]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
