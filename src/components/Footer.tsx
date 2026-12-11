import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0C] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <a
            href="#home"
            className="font-display text-base font-semibold tracking-tight text-[#F4F4F5] transition-colors hover:text-[#C8A26A]"
          >
            {PROFILE.name}
          </a>
          <p className="mt-1 text-xs text-[#71717A]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer social and contact links"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A1A1AA]"
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
          >
            Email
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
          >
            GitHub
          </a>
          <a
            href="#home"
            className="transition-colors hover:text-[#C8A26A] whitespace-nowrap shrink-0"
          >
            Back to Top
          </a>
        </nav>

        <p className="font-mono text-xs text-[#71717A] tabular-nums">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
