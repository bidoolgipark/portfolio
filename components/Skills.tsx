import SectionHeader from "./SectionHeader";

const SKILL_GROUPS = [
  {
    label: "Languages",
    color: "violet" as const,
    skills: ["Python", "Java", "TypeScript", "HTML/CSS"],
  },
  {
    label: "Frameworks & Libraries",
    color: "cyan" as const,
    skills: ["React", "Next.js", "FastAPI", "Pandas", "PyTorch", "Tailwind CSS"],
  },
  {
    label: "Data & Databases",
    color: "amber" as const,
    skills: ["PostgreSQL", "Supabase", "Excel", "Power BI", "Matplotlib"],
  },
  {
    label: "Tools & APIs",
    color: "pink" as const,
    skills: ["Mapbox", "MTA GTFS API", "Git", "Vite"],
  },
  {
    label: "Spoken Languages",
    color: "green" as const,
    skills: ["English (Native)", "Korean (Native)", "Spanish (Proficient)"],
  },
];

const COLOR_MAP = {
  violet: {
    pill: "bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20",
    label: "text-violet-400",
  },
  cyan: {
    pill: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20",
    label: "text-cyan-400",
  },
  amber: {
    pill: "bg-amber-500/10 text-amber-300 border border-amber-500/20 hover:bg-amber-500/20",
    label: "text-amber-400",
  },
  pink: {
    pill: "bg-pink-500/10 text-pink-300 border border-pink-500/20 hover:bg-pink-500/20",
    label: "text-pink-400",
  },
  green: {
    pill: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20",
    label: "text-emerald-400",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Abilities" title="Skills" />

        <div className="mt-16 space-y-8">
          {SKILL_GROUPS.map((group) => {
            const c = COLOR_MAP[group.color];
            return (
              <div
                key={group.label}
                className="flex flex-col sm:flex-row sm:items-start gap-4"
              >
                <span
                  className={`text-xs font-mono tracking-[0.25em] uppercase w-44 shrink-0 pt-1.5 ${c.label}`}
                >
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${c.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
