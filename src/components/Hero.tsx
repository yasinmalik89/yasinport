import { ArrowRight, FileDown, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { SocialIcon } from './SocialIcon';

export function Hero() {
  const { personal, socialLinks } = portfolioData;

  return (
    <section
      id="top"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[30rem] w-[52rem] rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-violet-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Identity & Status Pill */}
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl sm:rounded-full border border-cyan-400/25 bg-slate-900/70 backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-sm text-cyan-200 mb-6 shadow-sm">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono font-medium tracking-wide break-words">
                {personal.identityLine}
              </span>
            </div>

            {/* Name */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                {personal.name}
              </span>
            </h1>

            {/* Main Role Headline */}
            <p className="mt-3 text-xl sm:text-2xl lg:text-[1.65rem] font-display font-semibold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              {personal.roleHeadline}
            </p>

            {/* Quick Academic Metadata */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{personal.college}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{personal.location}</span>
              </span>
            </div>

            {/* Introduction Paragraph */}
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate-300/95 leading-relaxed">
              {personal.shortIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex w-full sm:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-cyan-500/30 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <span>Explore My Projects</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-slate-700/90 bg-slate-900/75 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <FileDown className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>Download My Resume</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Connect:
              </span>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {socialLinks.map((social) => {
                  const isExternal = social.id !== 'email';
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={`${social.label} (${social.handle})`}
                      title={`${social.label}: ${social.handle}`}
                      className="group inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <SocialIcon platform={social.id} className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Profile Photo Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[23rem] sm:max-w-[25rem]">
              {/* Subtle glowing gradient frame behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-violet-500/30 blur-2xl opacity-75"
              />

              <div className="relative glass-card rounded-[1.75rem] p-3 sm:p-3.5 border border-slate-700/60 space-y-3">
                <div className="relative overflow-hidden rounded-2xl bg-slate-900 aspect-[4/4.6] ring-1 ring-white/10">
                  <img
                    src={personal.profileImageHero}
                    alt={personal.profileImageAlt}
                    width={820}
                    height={943}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_12%]"
                  />
                </div>

                {/* Clean status card below portrait so photo remains 100% unobstructed */}
                <div className="rounded-xl border border-slate-700/70 bg-[#070b18]/90 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-mono text-cyan-300 uppercase tracking-wider">
                      {personal.currentYear} • B.Tech CSE
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 leading-snug">
                      {personal.availabilityBadge}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
