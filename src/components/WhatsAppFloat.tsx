import { portfolioData } from '../config/portfolioData';

export function buildWhatsAppHref() {
  const { baseUrl, prefilledMessage } = portfolioData.whatsapp;
  return `${baseUrl}?text=${encodeURIComponent(prefilledMessage)}`;
}

export function WhatsAppFloat() {
  const { whatsapp } = portfolioData;
  if (!whatsapp.enabled) return null;

  const href = buildWhatsAppHref();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${portfolioData.personal.name} on WhatsApp (${whatsapp.displayNumber})`}
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-[#071512]/90 backdrop-blur-xl px-3.5 py-3 sm:px-4 sm:py-3 text-sm font-semibold text-emerald-100 shadow-[0_10px_30px_rgba(16,185,129,0.28)] hover:border-emerald-300/70 hover:bg-emerald-950/95 hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-inner">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-4 h-4"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.34 4.97L2 22l5.26-1.38a9.86 9.86 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.76 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1.01-.33-1.74-.65-3.06-1.32-5.06-4.42-5.21-4.62-.15-.2-1.24-1.65-1.24-3.15s.79-2.23 1.07-2.54c.28-.31.61-.39.81-.39h.59c.19 0 .44-.07.69.53.25.61.87 2.12.95 2.28.08.15.13.33.03.53-.1.2-.15.33-.31.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.2-.31.41-.26.69-.15.28.1 1.78.84 2.09.99.31.15.51.23.59.36.08.13.08.74-.16 1.42Z" />
        </svg>
      </span>
      <span className="hidden sm:inline tracking-tight">WhatsApp</span>
    </a>
  );
}
