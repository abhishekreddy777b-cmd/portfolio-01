import { BookOpen, Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="cv-auto border-b border-zinc-200/80 py-16 sm:py-20 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-[#38BDF8]">
            01 // Academic Foundation
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Education
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-[#27272A] dark:bg-[#121216]">
          <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-[#38BDF8]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-zinc-900 sm:text-2xl dark:text-white">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-[#818CF8]">
                  {education.department}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-zinc-100">
                    {education.institution} — {education.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline & Grade Pills */}
            <div className="flex flex-wrap gap-3 lg:flex-col lg:items-end">
              <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs text-zinc-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300">
                <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>Graduation: {education.expectedGraduation}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs text-zinc-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300">
                <Award className="h-3.5 w-3.5 text-[#818CF8]" />
                <span>CGPA: {education.cgpa}</span>
              </div>
            </div>
          </div>

          {/* Coursework */}
          <div className="relative mt-6 border-t border-zinc-200 pt-6 dark:border-[#27272A]">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>KEY FOCUS &amp; COURSEWORK</span>
              <span className="ml-auto hidden items-center gap-1 sm:inline-flex">
                <MapPin className="h-3 w-3" />
                {education.location}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
