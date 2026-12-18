import { useEffect, useRef, useState } from 'react';
import { Award, Calendar, ExternalLink, Image as ImageIcon, Trophy, X } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { CertificationItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  // Show only genuine (non-placeholder) achievements, capped at a maximum of 2
  const verifiedCertifications = portfolioData.certifications
    .filter((item) => !item.isPlaceholder)
    .slice(0, 2);

  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (previewCert) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [previewCert]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setPreviewCert(null);
    };

    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  return (
    <section
      id="certifications"
      ref={ref}
      data-visible={isVisible}
      className="reveal-on-scroll relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Verified Credentials & Milestones"
          description="Only verified certifications and genuine achievements appear here — kept concise and honest as I grow."
        />

        {verifiedCertifications.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 border border-slate-800/90 max-w-3xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <Award className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-white">
                Verified Certifications Coming Soon
              </h3>
              <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                No external certificates are listed yet. Currently focused on 2nd-year B.Tech CSE coursework, programming practice, and building live projects like OffCampus. Verified credentials will be added here as they are earned.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {verifiedCertifications.map((cert) => (
              <article
                key={cert.id}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                      {cert.category === 'Hackathon' || cert.category === 'Coding Achievement' ? (
                        <Trophy className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Award className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[11px] font-mono text-cyan-300">
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-blue-300">
                    {cert.organization}
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    <span>{cert.date}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {(cert.certificateImage || cert.credentialUrl) && (
                  <div className="pt-3 border-t border-slate-800/70 flex flex-wrap items-center gap-3">
                    {cert.certificateImage && (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-400/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    )}

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Image Preview Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cert-modal-title"
        closedby="any"
      >
        {previewCert && (
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-700/80 bg-[#080d1c]/95 shadow-2xl w-full max-w-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
              <div>
                <h1 id="cert-modal-title" className="text-lg font-bold text-white">
                  {previewCert.title}
                </h1>
                <p className="text-xs text-slate-400">
                  {previewCert.organization} • {previewCert.date}
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {previewCert.certificateImage && (
              <div className="p-4 bg-slate-950">
                <img
                  src={previewCert.certificateImage}
                  alt={`${previewCert.title} certificate preview`}
                  className="w-full h-auto rounded-xl object-contain max-h-[65dvh]"
                />
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
