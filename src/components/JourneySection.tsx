import { motion } from 'motion/react';
import { JOURNEY_MILESTONES } from '../data/profile';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative border-t border-white/[0.07] bg-[#0D0D10] py-28 lg:py-36"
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
            04. Experience & Journey
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl lg:text-[2.75rem]">
            Academic foundations paired with hands-on product delivery.
          </h2>
        </motion.div>

        {/* Clean Architectural Timeline Rows */}
        <div className="mt-16 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12"
            >
              {/* Timeframe & Location */}
              <div className="lg:col-span-4">
                <p className="font-mono text-sm font-medium text-[#C8A26A] tabular-nums">
                  {item.period}
                </p>
                <p className="mt-2 text-sm font-medium text-[#F4F4F5]">
                  {item.organization}
                </p>
                <p className="mt-0.5 text-xs text-[#71717A]">{item.location}</p>
              </div>

              {/* Narrative & Highlights */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.72] text-[#A1A1AA]">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#D4D4D8]">
                  {item.highlights.map((point, pointIdx) => (
                    <li key={pointIdx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-px w-3 shrink-0 bg-[#C8A26A]"
                      />
                      <span className="leading-[1.65]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
