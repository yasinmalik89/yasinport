import { ArrowRight, GraduationCap, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { SocialIcon } from './SocialIcon';

export function Hero() {
  const { personal, socialLinks } = portfolioData;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#060913] lg:min-h-[44rem] flex items-center"
    >
      {/* Cinematic Hero Background Layer (Single Real Portrait Photo) */}
      <div className="pointer-events-none absolute inset-x-0 top-14 h-[21rem] sm:top-16 sm:h-[26rem] lg:inset-y-0 lg:left-auto lg:right-0 lg:top-0 lg:h-full lg:w-[58%] xl:w-[55%] overflow-hidden select-none">
        {/* Soft blue & cyan gradient glow around the portrait */}
        <div
          aria-hidden="true"
          className="portrait-glow absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-sky-500/15 blur-3xl"
        />

        {/* Real uploaded photograph — sharp & properly centered */}
        <img
          src={personal.profileAvatar}
          alt={personal.profileImageAlt}
          width={819}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="relative h-full w-full object-cover object-[50%_10%] lg:object-[50%_12%] opacity-90"
        />

        {/* Subtle peripheral lens blur keeping center face naturally sharp */}
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 52% 62% at 52% 36%, transparent 52%, black 100%)',
            maskImage:
              'radial-gradient(ellipse 52% 62% at 52% 36%, transparent 52%, black 100%)',
          }}
          className="absolute inset-0 backdrop-blur-[3px] bg-[#060913]/20"
        />

        {/* Soft blue/cyan atmospheric rim tint */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-blue-950/35 via-transparent to-cyan-500/10"
        />

        {/* Seamless dark navy blend masks for high text contrast */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-[#060913] via-[#060913]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#060913] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#060913]/85 via-[#060913]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 sm:h-36 lg:h-28 bg-gradient-to-t from-[#060913] via-[#060913]/80 to-transparent"
        />
      </div>

      {/* Subtle ambient electric-blue glow behind text */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute -top-24 left-1/3 h-[26rem] w-[42rem] rounded-full bg-gradient-to-tr from-blue-600/15 via-cyan-500/10 to-transparent blur-3xl"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-[20rem] pb-16 sm:pt-[25rem] sm:pb-24 lg:pt-36 lg:pb-28">
        <div className="max-w-2xl flex flex-col items-start text-left">
          {/* Status & Academic Pill */}
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl sm:rounded-full border border-cyan-400/25 bg-[#070c1a]/80 backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-sm text-cyan-200 mb-6 shadow-sm">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono font-medium tracking-wide break-words">
              {personal.currentYear} • {personal.availabilityBadge}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06] drop-shadow-[0_2px_16px_rgba(2,6,23,0.75)]">
            <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </h1>

          {/* Role Headline */}
          <p className="mt-3 text-lg sm:text-2xl lg:text-[1.65rem] font-display font-semibold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-sky-300 bg-clip-text text-transparent">
            {personal.roleHeadline}
          </p>

          {/* College & Location */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span>{personal.college}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
              <span>{personal.location}</span>
            </span>
          </div>

          {/* Introduction */}
          <p className="mt-6 max-w-xl text-base sm:text-lg text-slate-200/95 leading-[1.8] drop-shadow-[0_1px_10px_rgba(2,6,23,0.8)]">
            {personal.shortIntro}
          </p>

          {/* Existing CTA Buttons */}
          <div className="mt-8 flex w-full sm:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#projects"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-cyan-500/30 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
            >
              <span>View My Project</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-slate-700/90 bg-[#080e1f]/80 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
            >
              <Mail className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex flex-wrap items-center gap-2.5 sm:gap-3">
            {socialLinks.map((social) => {
              if (social.comingSoon || !social.href) {
                return (
                  <span
                    key={social.id}
                    title={`${social.label} — Coming Soon`}
                    aria-label={`${social.label} (Coming Soon)`}
                    className="inline-flex h-10 sm:h-11 items-center gap-1.5 rounded-xl border border-slate-800/80 bg-[#080e1f]/75 backdrop-blur-md px-3 text-slate-400 cursor-default"
                  >
                    <SocialIcon platform={social.id} className="w-4 h-4 opacity-70" />
                    <span className="text-[11px] font-mono text-slate-400">Soon</span>
                  </span>
                );
              }

              const isExternal = social.id !== 'email';
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label} (${social.handle})`}
                  title={`${social.label}: ${social.handle}`}
                  className="group inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#080e1f]/75 backdrop-blur-md text-slate-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <SocialIcon platform={social.id} className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
