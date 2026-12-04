import {
  ArrowDownRight,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const { profile, heroMetrics } = portfolioData;
  const isEmailPlaceholder = profile.email.startsWith('[');
  const isPhonePlaceholder = profile.phone.startsWith('[');
  const isLinkedinPlaceholder = profile.linkedinDisplay.startsWith('[');

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-[#27272A]"
    >
      {/* Subtle Ambient Glows & Grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 dark:opacity-35" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl dark:bg-[#38BDF8]/12" />
      <div className="pointer-events-none absolute right-1/4 top-16 h-72 w-72 rounded-full bg-[#818CF8]/15 blur-3xl dark:bg-[#818CF8]/12" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Intro, Bio & CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium text-sky-700 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {profile.statusText}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-[#818CF8]" />
                {profile.location}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] via-sky-400 to-[#818CF8] bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className="mt-4 font-mono text-sm font-medium text-indigo-600 sm:text-base dark:text-[#818CF8]">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {profile.bio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-[#38BDF8] dark:text-zinc-950 dark:shadow-[#38BDF8]/20 dark:hover:bg-sky-300"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:-translate-y-0.5 hover:border-[#818CF8]/60 hover:text-indigo-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-100 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8]"
              >
                <FileText className="h-4 w-4" />
                <span>View / Download Resume</span>
              </button>
            </div>

            {/* Social & Contact Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-zinc-700 transition hover:border-[#38BDF8]/60 hover:text-sky-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>{profile.githubHandle}</span>
              </a>

              <a
                href={isLinkedinPlaceholder ? '#contact' : profile.linkedinUrl}
                target={isLinkedinPlaceholder ? undefined : '_blank'}
                rel={isLinkedinPlaceholder ? undefined : 'noopener noreferrer'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-zinc-700 transition hover:border-[#818CF8]/60 hover:text-indigo-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-[#818CF8]/60 dark:hover:text-[#818CF8]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>{profile.linkedinDisplay}</span>
              </a>

              <a
                href={isEmailPlaceholder ? '#contact' : `mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-zinc-700 transition hover:border-[#38BDF8]/60 hover:text-sky-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{profile.email}</span>
              </a>

              <a
                href={isPhonePlaceholder ? '#contact' : `tel:${profile.phone}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-zinc-700 transition hover:border-[#38BDF8]/60 hover:text-sky-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{profile.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Developer Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 bg-white/90 p-6 shadow-xl shadow-zinc-200/50 backdrop-blur-sm dark:border-[#27272A] dark:bg-[#121216]/95 dark:shadow-none">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-[#27272A]">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <Terminal className="h-4 w-4 text-[#38BDF8]" />
                  <span>developer.profile.json</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:bg-[#818CF8]/15 dark:text-[#818CF8]">
                  <Sparkles className="h-3 w-3" />
                  AIML · REVA
                </span>
              </div>

              {/* Code-style summary */}
              <div className="mt-4 rounded-xl border border-zinc-200/80 bg-zinc-50 p-4 font-mono text-xs leading-relaxed dark:border-[#27272A] dark:bg-[#09090B]">
                <p className="text-zinc-400">
                  <span className="text-[#818CF8]">const</span>{' '}
                  <span className="text-sky-600 dark:text-[#38BDF8]">engineer</span> = {'{'}
                </p>
                <p className="pl-4 text-zinc-700 dark:text-zinc-300">
                  university:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &quot;REVA University, Bengaluru&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4 text-zinc-700 dark:text-zinc-300">
                  degree:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &quot;B.Tech CSE (AIML)&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4 text-zinc-700 dark:text-zinc-300">
                  domains: [
                  <span className="text-amber-600 dark:text-amber-300">&quot;Full-Stack Web&quot;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&quot;WebAR&quot;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&quot;IoT / CanSat&quot;</span>],
                </p>
                <p className="pl-4 text-zinc-700 dark:text-zinc-300">
                  github:{' '}
                  <span className="text-sky-600 dark:text-[#38BDF8]">
                    &quot;{profile.githubHandle}&quot;
                  </span>
                </p>
                <p className="text-zinc-400">{'}'};</p>
              </div>

              {/* Highlight Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-zinc-200/80 bg-zinc-50 p-3 dark:border-[#27272A] dark:bg-[#09090B]"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-sm font-bold text-zinc-900 dark:text-white">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-sky-600 dark:text-[#38BDF8]">
                      {metric.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
