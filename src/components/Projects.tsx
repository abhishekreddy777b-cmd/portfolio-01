import { useState } from 'react';
import {
  Activity,
  Award,
  Calendar,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  Ticket,
  Wrench,
  CheckSquare,
} from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

type FilterTab = 'All' | ProjectCategory;

const categoryIcons: Record<ProjectCategory, typeof Cpu> = {
  'Hardware & IoT': Cpu,
  'AI & AR': Activity,
  'Full-Stack Web': Layers,
};

const subProjectIcons = [Ticket, Wrench, CheckSquare];

function ProjectCard({ project }: { project: ProjectItem }) {
  const CategoryIcon = categoryIcons[project.category];
  const hasSubProjects = Boolean(project.subProjects && project.subProjects.length > 0);

  return (
    <article
      className={`animate-fast-in group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition duration-150 hover:border-sky-500/40 dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-[#38BDF8]/40 ${
        hasSubProjects ? 'md:col-span-2' : ''
      }`}
    >
      <div>
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300">
              <CategoryIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
              {project.category}
            </span>

            {project.badge && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                <Award className="h-3.5 w-3.5" />
                {project.badge}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <Calendar className="h-3.5 w-3.5" />
            {project.date}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-sky-600 sm:text-xl dark:text-white dark:group-hover:text-[#38BDF8]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {project.description}
        </p>

        {/* Sub-cards for grouped engineering & utility apps */}
        {project.subProjects && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.subProjects.map((sub, idx) => {
              const SubIcon = subProjectIcons[idx % subProjectIcons.length];
              return (
                <div
                  key={sub.title}
                  className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-[#27272A] dark:bg-[#09090B]"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    <SubIcon className="h-4 w-4 shrink-0 text-[#818CF8]" />
                    <span>{sub.title}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {sub.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {sub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Tags & GitHub Link */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-4 dark:border-[#27272A]">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-600 transition hover:text-indigo-600 dark:text-[#38BDF8] dark:hover:text-[#818CF8]"
        >
          <FolderGit2 className="h-4 w-4" />
          <span>View on GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  const getCategoryCount = (cat: FilterTab) =>
    cat === 'All'
      ? portfolioData.projects.length
      : portfolioData.projects.filter((p) => p.category === cat).length;

  return (
    <section
      id="projects"
      className="cv-auto border-b border-zinc-200/80 py-16 sm:py-20 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-[#38BDF8]">
              03 // Selected Builds
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
              Projects
            </h2>
            <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Hardware prototypes, WebAR health interfaces, multi-role platforms, and practical web utilities built and published on GitHub.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {portfolioData.projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                    isSelected
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-sky-700 dark:text-[#38BDF8]'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] ${
                      isSelected
                        ? 'bg-[#38BDF8]/20 text-sky-700 dark:text-[#38BDF8]'
                        : 'bg-zinc-100 text-zinc-500 dark:bg-[#09090B] dark:text-zinc-500'
                    }`}
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
