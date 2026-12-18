import { Code2, Compass, GraduationCap, MapPin, Rocket } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [GraduationCap, Code2, Compass, Rocket];

export function About() {
  const { personal, about } = portfolioData;
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={about.heading}
          description={about.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Story + Academic Profile Card (no duplicate photo) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-base sm:text-lg font-medium leading-[1.75] text-slate-100'
                      : 'text-[15px] sm:text-base leading-[1.8] text-slate-300/95'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-slate-800/90 bg-slate-950/65 px-4 py-3">
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Degree
                  </dt>
                  <dd className="mt-1 font-semibold text-white">B.Tech (CSE)</dd>
                </div>
                <div className="rounded-xl border border-slate-800/90 bg-slate-950/65 px-4 py-3">
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Academic Year
                  </dt>
                  <dd className="mt-1 font-semibold text-cyan-300">{personal.currentYear}</dd>
                </div>
                <div className="sm:col-span-2 rounded-xl border border-slate-800/90 bg-slate-950/65 px-4 py-3">
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Institution &amp; Location
                  </dt>
                  <dd className="mt-1 font-medium text-slate-200 leading-snug flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{personal.college}</span>
                    <span className="text-slate-600" aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      {personal.location}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: 4 Focus Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.focusPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="glass-card glass-card-hover group rounded-2xl p-6 flex flex-col gap-3.5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/15 to-cyan-400/10 text-cyan-300 group-hover:border-cyan-400/50 transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
