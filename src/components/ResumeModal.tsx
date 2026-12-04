import { useEffect } from 'react';
import { Download, Printer, X, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, education, skillCategories, projects, achievements, certifications } =
    portfolioData;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      className="print-only-container fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-[#27272A] dark:bg-[#121216] print-only-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 dark:border-[#27272A] dark:bg-[#09090B]">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <FileText className="h-4 w-4 text-[#38BDF8]" />
            <span>ATS-Friendly Resume Preview</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-[#38BDF8] hover:text-sky-600 dark:border-[#27272A] dark:bg-[#121216] dark:text-zinc-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            <a
              href={profile.resumePdfPath}
              download="Abhishek_Reddy_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:border-[#27272A] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ATS Resume Document */}
        <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-8 dark:bg-[#09090B]/70 print-only-container">
          <article className="print-resume-sheet mx-auto max-w-3xl rounded-xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-sm sm:p-10">
            {/* Header */}
            <header className="border-b-2 border-zinc-900 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-semibold text-zinc-700">{profile.headline}</p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-600">
                <span>{profile.location}</span>
                <span>•</span>
                <span>Email: {profile.email}</span>
                <span>•</span>
                <span>Phone: {profile.phone}</span>
                <span>•</span>
                <span>GitHub: github.com/{profile.githubHandle}</span>
                <span>•</span>
                <span>LinkedIn: {profile.linkedinDisplay}</span>
              </div>
            </header>

            {/* Summary */}
            <section className="mt-4">
              <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
                Summary
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-700">{profile.bio}</p>
            </section>

            {/* Education */}
            <section className="mt-4">
              <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
                Education
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <div>
                  <p className="font-bold text-zinc-900">{education.degree}</p>
                  <p className="text-zinc-700">
                    {education.institution} — {education.location}
                  </p>
                </div>
                <div className="text-right font-mono text-[11px] text-zinc-700">
                  <p>Expected Graduation: {education.expectedGraduation}</p>
                  <p>CGPA: {education.cgpa}</p>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mt-4">
              <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
                Technical Skills
              </h2>
              <div className="mt-2 space-y-1.5 text-xs text-zinc-700">
                {skillCategories.map((cat) => (
                  <p key={cat.id}>
                    <span className="font-bold text-zinc-900">{cat.title}: </span>
                    {cat.skills
                      .map((s) => (s.note ? `${s.name} (${s.note})` : s.name))
                      .join(', ')}
                  </p>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-4">
              <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
                Projects
              </h2>
              <div className="mt-2 space-y-3 text-xs text-zinc-700">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-zinc-900">
                        {project.title}
                        {project.badge ? ` (${project.badge})` : ''}
                      </p>
                      <span className="font-mono text-[11px] text-zinc-600">{project.date}</span>
                    </div>
                    <p className="mt-0.5 leading-relaxed">{project.description}</p>
                    {project.subProjects && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {project.subProjects.map((sub) => (
                          <li key={sub.title}>
                            <span className="font-semibold text-zinc-900">{sub.title}:</span>{' '}
                            {sub.description}
                          </li>
                        ))}
                      </ul>
                    )}
                    <p className="mt-0.5 font-mono text-[10px] text-zinc-600">
                      Technologies: {project.tags.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Achievements & Certifications */}
            <section className="mt-4">
              <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
                Achievements &amp; Certifications
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-zinc-700">
                {achievements.map((ach) => (
                  <li key={ach.id}>
                    <span className="font-bold text-zinc-900">{ach.title}:</span> {ach.description}
                  </li>
                ))}
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-bold text-zinc-900">{cert.title}</span> — {cert.issuer}
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
