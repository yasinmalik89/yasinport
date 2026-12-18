import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const { footer, socialLinks } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#050811] pt-10 pb-20 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 sm:pr-44 lg:pr-48">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Credit & Tagline */}
          <div className="text-center md:text-left">
            <p className="text-sm sm:text-base font-semibold text-white">
              {footer.creditText}
            </p>
            <p className="mt-1 text-xs text-slate-400">{footer.tagline}</p>
          </div>

          {/* Center: Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {socialLinks.map((social) => {
              if (social.comingSoon || !social.href) {
                return (
                  <span
                    key={social.id}
                    title={`${social.label} — Coming Soon`}
                    aria-label={`${social.label} (Coming Soon)`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 text-slate-400 cursor-default"
                  >
                    <SocialIcon platform={social.id} className="w-4 h-4 opacity-75" />
                    <span className="text-[11px] font-mono text-slate-400">Coming Soon</span>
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-400 hover:border-cyan-400/45 hover:text-cyan-300 hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <SocialIcon platform={social.id} className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Right: Copyright & Back to top */}
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>
              &copy; {currentYear} {footer.copyrightOwner}. All rights reserved.
            </span>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-cyan-400/45 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
