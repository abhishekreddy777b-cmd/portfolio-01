import { Code2, Cpu, Globe, Terminal } from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolioData';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  globe: Globe,
  terminal: Terminal,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="cv-auto border-b border-zinc-200/80 py-16 sm:py-20 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-[#38BDF8]">
            02 // Technical Stack
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Technical Skills
          </h2>
          <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Categorized bento overview of programming languages, computer science fundamentals, web &amp; AR engineering, and embedded hardware prototyping.
          </p>
        </div>

        {/* Categorized Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {portfolioData.skillCategories.map((category) => {
            const Icon = iconMap[category.iconName];
            const isWide = category.span === 'wide';
            const isCyan = category.accent === 'cyan';

            return (
              <div
                key={category.id}
                className={`group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 transition duration-150 hover:border-zinc-300 dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-zinc-700 ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity group-hover:opacity-100 ${
                    isCyan ? 'bg-[#38BDF8]/10 opacity-70' : 'bg-[#818CF8]/10 opacity-70'
                  }`}
                />

                <div className="relative flex items-start gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      isCyan
                        ? 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]'
                        : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:border-[#818CF8]/30 dark:bg-[#818CF8]/10 dark:text-[#818CF8]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs font-medium text-zinc-800 transition group-hover:border-zinc-300 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-200 dark:group-hover:border-zinc-700"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCyan ? 'bg-[#38BDF8]' : 'bg-[#818CF8]'
                        }`}
                      />
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span className="rounded-md bg-zinc-200/80 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                          {skill.note}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
