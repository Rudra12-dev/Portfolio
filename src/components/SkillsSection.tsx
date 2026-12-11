import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS, type SkillItem } from '../data/profile';

type FilterCategory = 'All' | SkillItem['category'];

const CATEGORIES: { value: FilterCategory; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Languages', label: 'Languages' },
  { value: 'Frontend', label: 'Frontend' },
  { value: 'Backend', label: 'Backend' },
  { value: 'Databases', label: 'Databases' },
  { value: 'Tools', label: 'Tools & Platforms' },
  { value: 'Interests', label: 'Interests' },
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.07] bg-[#0D0D10] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-wide text-[#C8A26A] tabular-nums">
              02. Technical Capabilities
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl lg:text-[2.75rem]">
              Core languages, web engineering, and areas of focus.
            </h2>
          </motion.div>

          {/* Interactive Filter Controls (functional buttons, clean segmented control) */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-white/[0.08] bg-[#111114] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category.value;
              return (
                <button
                  key={category.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#F4F4F5] text-[#0A0A0C]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Single-Elevation Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-white/[0.08] border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => (
            <motion.article
              key={skill.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between bg-[#111114] p-7 transition-colors duration-200 hover:bg-[#16161B]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#71717A]">
                  <span>{skill.category}</span>
                  <span className="font-mono tabular-nums text-[#C8A26A]/85">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F4F4F5] transition-colors duration-150 group-hover:text-[#C8A26A]">
                  {skill.name}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-[#A1A1AA]">
                  {skill.scope}
                </p>

                <p className="mt-4 text-sm leading-[1.7] text-[#A1A1AA]">
                  {skill.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
