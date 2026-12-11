import { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.07] bg-[#0A0A0C] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Index & Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-wide text-[#C8A26A] tabular-nums">
            01. About
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl lg:text-[2.75rem]">
            Engineering clarity grounded in fundamentals and real-world utility.
          </h2>
        </motion.div>

        {/* Balanced 2-Column Editorial Split */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-lg font-medium leading-[1.65] text-[#F4F4F5] sm:text-xl">
                {PROFILE.aboutLead}
              </p>

              <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-[#A1A1AA]">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Direct Verified Links Row (clean typography, zero pills) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-sm text-[#A1A1AA]">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="text-[#71717A]">
                ·
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#F4F4F5] underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-[#C8A26A] hover:decoration-[#C8A26A]"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true" className="text-[#71717A]">
                ·
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F4F4F5] underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-[#C8A26A] hover:decoration-[#C8A26A]"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#71717A]">
                ·
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F4F4F5] underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-[#C8A26A] hover:decoration-[#C8A26A]"
              >
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Editorial Media Frame (matching split height) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-sm border border-white/[0.08] bg-[#111114]">
              {!imgError ? (
                <img
                  src={PROFILE.workspaceImage}
                  alt={PROFILE.workspaceImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(200,162,106,0.12),#111114_70%)] p-8 text-center">
                  <p className="font-display text-xl font-medium text-[#F4F4F5]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{PROFILE.degree}</p>
                </div>
              )}

              {/* Subtle bottom editorial caption over measured scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pb-5 pt-14">
                <p className="font-display text-sm font-medium text-[#F4F4F5]">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-[#D4D4D8]">
                  {PROFILE.academicLevel} · {PROFILE.institution}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Factual Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-10 lg:grid-cols-4 lg:gap-8"
        >
          {PROFILE.profileMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="text-xs font-medium text-[#71717A]">{metric.label}</p>
              <p className="font-display text-lg font-medium text-[#F4F4F5] tabular-nums sm:text-xl">
                {metric.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
