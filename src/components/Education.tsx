import { Calendar, CheckCircle2, GraduationCap, MapPin, PencilLine } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const { education } = portfolioData;
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background & Qualifications"
          description="My current undergraduate engineering journey, structured cleanly so previous schooling and future qualifications can be added anytime."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-8">
          {education.map((item) => (
            <article
              key={item.id}
              className={`relative glass-card glass-card-hover rounded-2xl p-6 sm:p-8 ${
                item.isPlaceholder ? 'border-dashed border-slate-700/80 opacity-90' : ''
              }`}
            >
              {/* Timeline indicator dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[39px] top-8 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-[#060913] ${
                  item.isCurrent
                    ? 'bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]'
                    : 'bg-slate-600'
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-medium ${
                        item.isCurrent
                          ? 'border border-cyan-400/35 bg-cyan-400/10 text-cyan-300'
                          : 'border border-slate-700 bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      {item.isPlaceholder ? (
                        <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {item.status}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white pt-1">
                    {item.degree}
                  </h3>
                  {item.branch && (
                    <p className="text-base font-medium text-cyan-200/90">
                      {item.branch}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
                <span className="font-medium text-white">{item.institution}</span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  {item.location}
                </span>
              </div>

              {item.highlights.length > 0 && (
                <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-5">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300">
                      <CheckCircle2
                        className="w-4 h-4 text-cyan-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
