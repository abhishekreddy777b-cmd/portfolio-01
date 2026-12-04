import { Award, BadgeCheck, ExternalLink, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="cv-auto border-b border-zinc-200/80 py-16 sm:py-20 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-[#38BDF8]">
            04 // Recognition &amp; Credentials
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Achievements &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Achievements Column */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-[#27272A] dark:bg-[#121216]">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-500">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                Achievements
              </h3>
            </div>

            <div className="space-y-4">
              {portfolioData.achievements.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-[#27272A] dark:bg-[#09090B]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </h4>
                    </div>
                    <span className="shrink-0 rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-700 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-sky-600 hover:underline dark:text-[#38BDF8]"
                    >
                      <span>github.com/{portfolioData.profile.githubHandle}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-[#27272A] dark:bg-[#121216]">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:border-[#818CF8]/30 dark:bg-[#818CF8]/10 dark:text-[#818CF8]">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                Certifications
              </h3>
            </div>

            <div className="space-y-3.5">
              {portfolioData.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:flex-row sm:items-center dark:border-[#27272A] dark:bg-[#09090B]"
                >
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {cert.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                      Issuer:{' '}
                      <span
                        className={
                          cert.isTodo
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-indigo-600 dark:text-[#818CF8]'
                        }
                      >
                        {cert.issuer}
                      </span>
                    </p>
                  </div>

                  {cert.countBadge && (
                    <span className="w-fit shrink-0 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-600 dark:border-[#818CF8]/30 dark:bg-[#818CF8]/10 dark:text-[#818CF8]">
                      {cert.countBadge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
