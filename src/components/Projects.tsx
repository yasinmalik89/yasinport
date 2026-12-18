import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, Eye, FolderGit2, X } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

function FeaturedProjectShowcase({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="glass-card glass-card-hover group rounded-3xl overflow-hidden border border-slate-700/70">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Live Screenshot Preview */}
        <div className="lg:col-span-7 relative bg-slate-950 overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800/80">
          <div className="relative aspect-[16/10] lg:h-full w-full overflow-hidden">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-transparent to-[#060913]/20"
            />
          </div>

          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#060913]/85 backdrop-blur-md px-3 py-1 text-xs font-mono text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              {project.category}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/80 backdrop-blur-md px-3 py-1 text-xs font-mono text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {project.statusLabel}
            </span>
          </div>
        </div>

        {/* Right: Project Details & Live Demo Action */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-300">
              <span>Showcase Project</span>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <span className="text-slate-400">offcampus-lake.vercel.app</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-cyan-200 transition-colors">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.shortDescription}
            </p>

            {project.highlights.length > 0 && (
              <ul className="pt-2 space-y-2.5 border-t border-slate-800/80">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300/95">
                    <CheckCircle2
                      className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {project.technologies.length > 0 && (
              <ul
                className="pt-2 flex flex-wrap gap-1.5"
                aria-label={`Technologies used in ${project.title}`}
              >
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-mono text-blue-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-cyan-500/30 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
            >
              <span>Live Demo</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 text-sm font-medium text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>Details</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 text-sm font-medium text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="glass-card glass-card-hover group rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-slate-800/80">
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent"
          />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="rounded-lg border border-slate-700/80 bg-[#060913]/85 backdrop-blur-md px-2.5 py-1 text-xs font-mono text-cyan-300">
              {project.category}
            </span>
            <span className="rounded-lg border border-cyan-400/35 bg-cyan-500/15 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono font-medium text-cyan-200">
              {project.statusLabel}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
            {project.shortDescription}
          </p>

          {project.technologies.length > 0 && (
            <ul
              className="mt-5 flex flex-wrap gap-1.5"
              aria-label={`Technologies used in ${project.title}`}
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-mono text-blue-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:border-cyan-400/45 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Details</span>
        </button>
      </div>
    </article>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const showFilters = projects.length > 1;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveProject(null);
    };

    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);

      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Featured Work"
            title="Project Showcase"
            description="Highlighting my live web project, easily expandable in src/config/portfolioData.ts as new applications are built."
          />

          {showFilters && (
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2 pb-2"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/20'
                        : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Single Large Showcase Card when 1 project is featured, or responsive grid if more are added */}
        {filteredProjects.length === 1 ? (
          <FeaturedProjectShowcase
            project={filteredProjects[0]}
            onInspect={setActiveProject}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={setActiveProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Native Accessible Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        closedby="any"
      >
        {activeProject && (
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-700/80 bg-[#080d1c]/95 shadow-2xl w-full max-w-2xl">
            <div className="relative aspect-video bg-slate-950">
              <img
                src={activeProject.thumbnail}
                alt={activeProject.thumbnailAlt}
                className="h-full w-full object-cover object-top"
              />
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project details"
                className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-[#060913]/85 text-slate-200 hover:text-white hover:border-cyan-400/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5 overflow-y-auto max-h-[55dvh]">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-mono text-cyan-300">
                  {activeProject.category}
                </span>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-mono text-emerald-200">
                  {activeProject.statusLabel}
                </span>
              </div>

              <h1 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
                {activeProject.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeProject.fullDescription}
              </p>

              {activeProject.highlights.length > 0 && (
                <div>
                  <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Verified Highlights
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                    {activeProject.highlights.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.technologies.length > 0 && (
                <div>
                  <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Technologies
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:border-cyan-400/50 transition-colors"
                  >
                    <FolderGit2 className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                    <span>View Source on GitHub</span>
                  </a>
                )}

                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
