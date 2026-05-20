import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { PROJECTS } from "@/lib/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Work" title="Projects" />

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {PROJECTS.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className={`group relative rounded-2xl p-6 bg-white/[0.03] border ${p.border} hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-${p.color}-500/10 transition-all duration-300`}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${p.gradient} rounded-t-2xl`}
              />

              {p.award && (
                <div className="mb-3">
                  <span
                    className={`inline-block text-xs px-3 py-1 rounded-full border font-medium ${p.badge}`}
                  >
                    {p.award}
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-lg text-white leading-snug group-hover:text-violet-300 transition-colors">
                  {p.title}
                </h3>
                <span className="text-xs text-slate-500 whitespace-nowrap ml-4 mt-1 shrink-0">
                  {p.period}
                </span>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.tagline}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech[0].items.map((t) => (
                  <span key={t} className={`text-xs px-2.5 py-1 rounded-full ${p.pill}`}>
                    {t}
                  </span>
                ))}
              </div>

              <span className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors flex items-center gap-1">
                View case study
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
