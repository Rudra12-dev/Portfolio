import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/profile';

function ProjectImage({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/[0.08] bg-[#111114]">
      {!failed ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_40%_35%,rgba(200,162,106,0.14),#111114_72%)] p-8 text-center">
          <span className="font-mono text-xs text-[#C8A26A] tabular-nums">
            {project.index}
          </span>
          <p className="mt-2 font-display text-2xl font-semibold text-[#F4F4F5]">
            {project.title}
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">{project.subtitle}</p>
        </div>
      )}

      {/* Subtle gradient scrim + interactive inspect trigger */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95" />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4">
        <div className="text-xs text-[#D4D4D8]">
          <span className="font-mono tabular-nums text-[#C8A26A]">{project.index}</span>
          <span aria-hidden="true" className="mx-2 text-white/30">
            /
          </span>
          <span>Deployed on {project.deploymentHost}</span>
        </div>

        <button
          type="button"
          onClick={() => onInspect(project)}
          aria-label={`Inspect ${project.title} case study`}
          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-white/20 bg-[#0A0A0C]/85 px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#C8A26A] hover:text-[#C8A26A] whitespace-nowrap shrink-0"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Case Study</span>
        </button>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.07] bg-[#0A0A0C] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-wide text-[#C8A26A] tabular-nums">
            03. Selected Projects
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl lg:text-[2.75rem]">
            Live web applications built for practical, real-world domains.
          </h2>
        </motion.div>

        {/* Alternating Editorial Case-Study Layouts */}
        <div className="mt-20 space-y-24 lg:space-y-32">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-10 border-t border-white/[0.07] pt-14 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual Column */}
                <div
                  className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ProjectImage project={project} onInspect={setActiveProject} />
                </div>

                {/* Editorial Specification Column */}
                <div
                  className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <p className="text-xs font-medium text-[#A1A1AA]">
                    <span className="font-mono text-[#C8A26A] tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-white/25">
                      ·
                    </span>
                    <span>{project.category}</span>
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#C8A26A]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.72] text-[#D4D4D8]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-5 text-sm">
                    <div>
                      <p className="text-xs font-medium text-[#71717A]">
                        Problem Addressed
                      </p>
                      <p className="mt-1 leading-[1.65] text-[#A1A1AA]">
                        {project.problemSolved}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#71717A]">
                        Contribution
                      </p>
                      <p className="mt-1 leading-[1.65] text-[#A1A1AA]">
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Stack as Clean Unboxed Metadata */}
                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <p className="text-xs font-medium text-[#71717A]">
                      Technologies
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Action Controls */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#F4F4F5] px-5 text-xs font-semibold text-[#0A0A0C] transition-colors duration-150 hover:bg-[#C8A26A] whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-1.5 rounded-sm border border-white/15 px-4 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#C8A26A] hover:text-[#C8A26A] whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex h-11 items-center px-2 text-xs font-medium text-[#A1A1AA] underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F5] hover:decoration-[#C8A26A] whitespace-nowrap shrink-0"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Case Study Inspection Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-sm border border-white/15 bg-[#111114]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="text-xs text-[#A1A1AA]">
                <span className="font-mono text-[#C8A26A] tabular-nums">
                  {activeProject.index}
                </span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span>{activeProject.context}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-[#F4F4F5] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="max-h-[80vh] overflow-y-auto">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0A0A0C]">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="case-study-title"
                  className="font-display text-2xl font-semibold text-[#F4F4F5] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#C8A26A]">
                  {activeProject.subtitle}
                </p>

                <p className="mt-5 text-[15px] leading-[1.75] text-[#D4D4D8]">
                  {activeProject.shortDescription}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-medium text-[#71717A]">
                      Problem Being Solved
                    </h4>
                    <p className="mt-2 text-sm leading-[1.68] text-[#A1A1AA]">
                      {activeProject.problemSolved}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-[#71717A]">
                      My Contribution
                    </h4>
                    <p className="mt-2 text-sm leading-[1.68] text-[#A1A1AA]">
                      {activeProject.contribution}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-6">
                  <h4 className="text-xs font-medium text-[#71717A]">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#D4D4D8]">
                    {activeProject.keyFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-[#C8A26A] tabular-nums mt-0.5"
                        >
                          0{i + 1}
                        </span>
                        <span className="leading-[1.6]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                  <p className="text-xs text-[#A1A1AA]">
                    {activeProject.technologies.join(' · ')}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#F4F4F5] px-5 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#C8A26A] whitespace-nowrap shrink-0"
                    >
                      <span>Open Live Site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-1.5 rounded-sm border border-white/15 px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A] whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
