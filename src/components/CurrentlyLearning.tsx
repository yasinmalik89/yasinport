import { Binary, Layers, LayoutGrid, Sparkles, Terminal } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { LearningItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

function LearningIcon({ iconName }: { iconName: LearningItem['iconName'] }) {
  const cls = 'w-5 h-5';
  switch (iconName) {
    case 'binary':
      return <Binary className={cls} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function CurrentlyLearning() {
  const { currentlyLearning } = portfolioData;
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="learning"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Continuous Growth"
          title="Currently Learning"
          description="Core subjects and modern engineering areas I am actively studying and practicing right now — easily editable as my learning roadmap evolves."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentlyLearning.map((item) => (
            <article
              key={item.id}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <LearningIcon iconName={item.iconName} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    In Progress
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.topic}
                </h3>
                <p className="text-xs font-mono text-cyan-300 mt-0.5">
                  {item.subtitle}
                </p>

                <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/70">
                {item.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
