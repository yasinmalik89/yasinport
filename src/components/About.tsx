import { Code2, Compass, GraduationCap, Rocket } from 'lucide-react';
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Profile Image + Quick Facts */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-4 sm:p-5">
              <div className="overflow-hidden rounded-xl bg-slate-900 aspect-[4/4.5] ring-1 ring-white/10">
                <img
                  src={personal.profileImageAbout}
                  alt={personal.profileImageAlt}
                  width={560}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_12%]"
                />
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-slate-800/90 bg-slate-950/60 px-3.5 py-3">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Degree
                  </dt>
                  <dd className="mt-1 font-semibold text-white">B.Tech (CSE)</dd>
                </div>
                <div className="rounded-xl border border-slate-800/90 bg-slate-950/60 px-3.5 py-3">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Academic Year
                  </dt>
                  <dd className="mt-1 font-semibold text-cyan-300">{personal.currentYear}</dd>
                </div>
                <div className="col-span-2 rounded-xl border border-slate-800/90 bg-slate-950/60 px-3.5 py-3">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Institution &amp; Location
                  </dt>
                  <dd className="mt-1 font-medium text-slate-200">
                    {personal.college} — {personal.location}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Story & Focus Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base sm:text-[1.03rem] leading-relaxed text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.focusPillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col gap-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-white">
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
      </div>
    </section>
  );
}
