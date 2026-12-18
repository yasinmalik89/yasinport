import {
  Braces,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layout,
  MonitorSmartphone,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { SkillCategory, SkillLevel } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

function CategoryIcon({ iconName }: { iconName: SkillCategory['iconName'] }) {
  const cls = 'w-5 h-5';
  switch (iconName) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

function SkillItemIcon({ skillName }: { skillName: string }) {
  const normalized = skillName.toLowerCase();
  const cls = 'w-4 h-4 text-cyan-300 shrink-0';

  if (normalized === 'c' || normalized === 'c++' || normalized === 'java' || normalized === 'python') {
    return <FileCode2 className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('javascript') || normalized.includes('typescript')) {
    return <Braces className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('html') || normalized.includes('css') || normalized.includes('tailwind')) {
    return <Layout className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('react') || normalized.includes('vite')) {
    return <Sparkles className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('responsive')) {
    return <MonitorSmartphone className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('rest') || normalized.includes('api')) {
    return <Server className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('sql') || normalized.includes('database')) {
    return <Database className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('git')) {
    return <GitBranch className={cls} aria-hidden="true" />;
  }
  if (normalized.includes('linux') || normalized.includes('cli') || normalized.includes('vs code')) {
    return <Terminal className={cls} aria-hidden="true" />;
  }
  return <Code2 className={cls} aria-hidden="true" />;
}

function getLevelBadgeStyle(level: SkillLevel): string {
  switch (level) {
    case 'Familiar With':
      return 'border-cyan-400/25 bg-cyan-400/10 text-cyan-200';
    case 'Currently Learning':
      return 'border-blue-400/25 bg-blue-500/10 text-blue-200';
    case 'Beginner':
      return 'border-slate-700 bg-slate-800/80 text-slate-300';
  }
}

export function Skills() {
  const { skills } = portfolioData;
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies, Languages & Tools"
          description="Four core areas organized honestly around what I am familiar with, currently learning, and starting to explore — without artificial percentage bars."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.categories.map((category) => (
            <article
              key={category.id}
              className="glass-card glass-card-hover group rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/15 to-cyan-400/10 text-cyan-300 group-hover:border-cyan-400/50 transition-colors">
                    <CategoryIcon iconName={category.iconName} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-cyan-200 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      {category.skills.length} technologies
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-sm text-slate-400 leading-relaxed">
                  {category.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-950/65 px-3.5 py-2.5 hover:border-cyan-400/40 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <SkillItemIcon skillName={skill.name} />
                        <span className="text-xs sm:text-sm font-medium text-slate-100 truncate">
                          {skill.name}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] sm:text-[11px] font-mono ${getLevelBadgeStyle(
                          skill.level
                        )}`}
                      >
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs font-mono text-slate-500">
          * {skills.note}
        </p>
      </div>
    </section>
  );
}
