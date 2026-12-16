import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Eye, FolderGit2, Layers3, X } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="glass-card glass-card-hover group rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        {/* Thumbnail */}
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

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="rounded-lg border border-slate-700/80 bg-[#060913]/85 backdrop-blur-md px-2.5 py-1 text-xs font-mono text-cyan-300">
              {project.category}
            </span>
            {project.isPlaceholder && (
              <span className="rounded-lg border border-amber-400/40 bg-amber-500/15 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono font-medium text-amber-200">
                {project.statusLabel}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Tech Stack */}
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
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 pb-6 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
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

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400/15 border border-cyan-400/35 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/25 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View Project</span>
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

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  // Open native modal when activeProject changes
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

  // Safari fallback for closedby="any" light-dismiss + clean state sync on close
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
            eyebrow="My Projects"
            title="Featured Project Gallery"
            description="Three clearly labeled editable placeholder projects ready to be customized in src/config/portfolioData.ts. Add unlimited projects, categories, screenshots, and links anytime."
          />

          {/* Category Filter Pills */}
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
        </div>

        {/* Clear Placeholder Info Banner */}
        <div className="mb-8 rounded-2xl border border-amber-400/25 bg-amber-500/5 px-5 py-3.5 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-amber-100/90">
          <Layers3 className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
          <span>
            <strong>Starter Templates:</strong> Project One, Project Two, and Project Three are editable placeholders, not completed projects. Update or add new entries in{' '}
            <code className="font-mono text-cyan-300 bg-slate-900/80 px-1.5 py-0.5 rounded">
              src/config/portfolioData.ts
            </code>
            .
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setActiveProject}
            />
          ))}
        </div>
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
                className="h-full w-full object-cover"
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
                {activeProject.isPlaceholder && (
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-mono text-amber-200">
                    {activeProject.statusLabel}
                  </span>
                )}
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
                    Project Notes
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                    {activeProject.highlights.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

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

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:border-cyan-400/50 transition-colors"
                >
                  <FolderGit2 className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>

                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
