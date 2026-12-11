import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/profile';

function CertificatePreviewThumb({
  item,
  onOpen,
}: {
  item: AchievementItem;
  onOpen: (item: AchievementItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`Preview certificate: ${item.title}`}
      className="group/thumb relative block aspect-[16/11] w-full overflow-hidden border-b border-white/[0.08] bg-[#0A0A0C] text-left"
    >
      {!imgFailed ? (
        <img
          src={item.certificateImage}
          alt={item.certificateAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/thumb:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#141418] p-6 text-center">
          <span className="font-mono text-xs text-[#C8A26A] tabular-nums">
            {item.index}
          </span>
          <p className="mt-2 font-display text-sm font-medium text-[#F4F4F5]">
            {item.title}
          </p>
        </div>
      )}

      {/* Measured contrast scrim + quiet hover cue */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-75 transition-opacity duration-200 group-hover/thumb:opacity-90" />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-3.5 text-xs">
        <span className="font-mono text-[#D4D4D8] tabular-nums">{item.date}</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-[#F4F4F5] transition-colors group-hover/thumb:text-[#C8A26A]">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </div>
    </button>
  );
}

export function AchievementsSection() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="achievements"
      className="relative border-t border-white/[0.07] bg-[#0A0A0C] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-wide text-[#C8A26A] tabular-nums">
            05. Achievements & Certifications
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl lg:text-[2.75rem]">
            Verified hackathons, recognitions, and technical certifications.
          </h2>
        </motion.div>

        {/* 3-Column Editorial Certificate Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between overflow-hidden rounded-sm border border-white/[0.08] bg-[#111114] transition-colors duration-200 hover:border-[#C8A26A]/45"
            >
              <div>
                <CertificatePreviewThumb item={item} onOpen={setSelected} />

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#A1A1AA]">
                    <span>{item.category}</span>
                    <span className="font-mono text-[#C8A26A] tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#F4F4F5] transition-colors duration-150 group-hover:text-[#C8A26A]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-[#A1A1AA]">
                    {item.organization}
                  </p>

                  {item.credentialId && (
                    <p className="mt-2 font-mono text-[11px] text-[#71717A] tabular-nums">
                      {item.credentialId}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-[1.7] text-[#A1A1AA]">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] px-6 py-4 sm:px-7">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="text-xs font-medium text-[#F4F4F5] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#C8A26A] hover:decoration-[#C8A26A] whitespace-nowrap shrink-0"
                >
                  Preview Certificate
                </button>

                {item.referenceUrl && (
                  <a
                    href={item.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-3xl overflow-hidden rounded-sm border border-white/15 bg-[#111114]"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#A1A1AA]">
                <span className="font-mono text-[#C8A26A] tabular-nums">
                  {selected.index}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{selected.category}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums">{selected.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-[#F4F4F5] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Full Certificate Visual */}
            <div className="max-h-[82vh] overflow-y-auto">
              <div className="border-b border-white/[0.08] bg-[#0A0A0C] p-4 sm:p-6">
                <img
                  src={selected.certificateImage}
                  alt={selected.certificateAlt}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[54vh] w-auto rounded-sm object-contain"
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="achievement-modal-title"
                  className="font-display text-2xl font-semibold text-[#F4F4F5]"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-[#C8A26A]">
                  {selected.organization}
                  {selected.credentialId ? ` · ${selected.credentialId}` : ''}
                </p>

                <p className="mt-4 text-[15px] leading-[1.75] text-[#D4D4D8]">
                  {selected.details}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
                  {selected.referenceUrl && selected.referenceLabel && (
                    <a
                      href={selected.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#F4F4F5] px-5 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#C8A26A] whitespace-nowrap shrink-0"
                    >
                      <span>{selected.referenceLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="inline-flex h-11 items-center rounded-sm border border-white/15 px-5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
