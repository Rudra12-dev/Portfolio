export function EditorialMarquee() {
  const items = [
    'Software Engineering',
    'Full-Stack Web Development',
    'React & JavaScript',
    'C & SQL Fundamentals',
    'Smart India Hackathon',
    'Real-World Digital Products',
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-white/[0.07] bg-[#0A0A0C] py-4 select-none"
    >
      <div className="animate-marquee flex items-center gap-10">
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-sm font-medium tracking-wide text-[#71717A]">
              {item}
            </span>
            <span className="text-[#C8A26A]/70">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
