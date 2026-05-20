import SectionHeader from "./SectionHeader";

const EXPERIENCES = [
  {
    role: "Data Science Analyst",
    company: "Korea Metaverse Journal",
    location: "Seoul, South Korea",
    period: "May 2025 – Jul 2025",
    color: "cyan" as const,
    bullets: [
      "Assisted editorial journalists with content support and field reporting of 100+ companies at COEX Exhibition Hall for AI and technology news reports.",
      "Researched methods to spread awareness of the Global Metaverse AI Film Festival as marketing and promotion staff.",
      "Collected and organized information from 100+ COEX exhibitors to build a structured internal database in Excel.",
    ],
  },
  {
    role: "Ammunition Specialist / Worksite Translator, Staff Sergeant",
    company: "Republic of Korea Air Force — 11th Fighter Wing",
    location: "Daegu, South Korea",
    period: "Oct 2023 – May 2025",
    color: "violet" as const,
    bullets: [
      "Supervised data management of missiles and munitions in coordination with US counterparts under strict security and inspection procedures.",
      "Served as official translator between USAF and ROKAF in daily joint operations on inspecting and organizing munitions.",
      "Participated in joint exercises with the United States Air Force (Ulchi Freedom Shield).",
    ],
  },
];

const COLOR_MAP = {
  cyan: {
    dot: "bg-cyan-400",
    border: "border-cyan-500/20",
    badge: "bg-cyan-500/10 text-cyan-300",
  },
  violet: {
    dot: "bg-violet-400",
    border: "border-violet-500/20",
    badge: "bg-violet-500/10 text-violet-300",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Background" title="Experience" />

        <div className="mt-16 relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/40 via-cyan-500/20 to-transparent" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => {
              const c = COLOR_MAP[exp.color];
              return (
                <div key={exp.role} className="relative pl-14">
                  <div
                    className={`absolute left-2.5 top-6 w-3 h-3 rounded-full ${c.dot} ring-4 ring-[#0c0c14]`}
                  />

                  <div
                    className={`rounded-2xl p-6 bg-white/[0.03] border ${c.border}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-bold text-white text-lg leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-slate-400 text-sm mt-0.5">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium shrink-0 ${c.badge}`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="text-slate-400 text-sm leading-relaxed flex gap-3"
                        >
                          <span className="text-slate-600 mt-0.5 shrink-0">›</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
