import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { downloadVerifiedResumePdf } from '../utils/resumePdf';
import { HeroScene3D } from './HeroScene3D';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0A0A0C] pt-16"
    >
      {/* Full-viewport interactive 3D architectural backdrop */}
      <HeroScene3D />

      {/* Measured contrast scrim preserving WCAG AAA readability over 3D geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/82 to-transparent lg:via-[#0A0A0C]/72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0A0A0C] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Quiet unboxed typographic metadata kicker (zero pills, zero pulsing dots) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#A1A1AA]"
          >
            <span>{PROFILE.institution}</span>
            <span aria-hidden="true" className="text-[#C8A26A]">
              ·
            </span>
            <span>B.Tech CSE</span>
            <span aria-hidden="true" className="text-[#C8A26A]">
              ·
            </span>
            <span className="font-mono tabular-nums">Class of {PROFILE.expectedGraduation}</span>
          </motion.div>

          {/* Primary Display Name */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F4F4F5]"
          >
            {PROFILE.name}
          </motion.h1>

          {/* Designation */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-display text-lg font-medium tracking-wide text-[#C8A26A] sm:text-xl"
          >
            {PROFILE.role}
          </motion.p>

          {/* Crisp Engineering Value Statement */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-[1.7] text-[#D4D4D8] sm:text-[17px]"
          >
            {PROFILE.heroStatement}
          </motion.p>

          {/* Actions: 1 primary CTA + 2 clean editorial secondary controls */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-sm bg-[#F4F4F5] px-6 text-sm font-semibold text-[#0A0A0C] transition-colors duration-150 hover:bg-[#C8A26A] whitespace-nowrap shrink-0"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={downloadVerifiedResumePdf}
              className="inline-flex h-12 items-center gap-2 rounded-sm border border-white/15 bg-[#111114]/90 px-5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#C8A26A] hover:text-[#C8A26A] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex h-12 items-center px-3 text-sm font-medium text-[#A1A1AA] underline decoration-white/20 underline-offset-8 transition-colors duration-150 hover:text-[#F4F4F5] hover:decoration-[#C8A26A] whitespace-nowrap shrink-0"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 text-xs font-medium tracking-wide text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#C8A26A]" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
