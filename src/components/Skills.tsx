import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { SkillCategory } from '../types/portfolio';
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
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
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
          description="Categorized technical skills organized cleanly without artificial proficiency scores — easy to add, update, or reorganize as I grow."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.categories.map((category) => (
            <article
              key={category.id}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/15 to-cyan-400/10 text-cyan-300">
                    <CategoryIcon iconName={category.iconName} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {category.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      {category.skills.length} items
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors"
                    >
                      {skill}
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
