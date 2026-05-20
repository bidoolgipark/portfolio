import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, PROJECTS } from "@/lib/projects";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: `${project.title} — Hyunjun Park` };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#0c0c14] text-slate-100">
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors mb-12"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to projects
        </Link>

        {/* Header */}
        <div className="mb-12">
          {project.award && (
            <span
              className={`inline-block text-xs px-3 py-1 rounded-full border font-medium mb-4 ${project.badge}`}
            >
              {project.award}
            </span>
          )}

          <h1
            className={`text-4xl md:text-5xl font-black leading-tight mb-4 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
          >
            {project.title}
          </h1>

          <p className="text-slate-400 text-sm font-mono mb-6">{project.period}</p>

          <p className="text-xl text-slate-300 leading-relaxed">{project.tagline}</p>
        </div>

        {/* Divider */}
        <div className={`h-px bg-gradient-to-r ${project.gradient} opacity-30 mb-12`} />

        {/* Overview */}
        <section className="mb-12">
          <h2 className="text-xs font-mono text-slate-500 tracking-[0.25em] uppercase mb-4">
            Overview
          </h2>
          <p className="text-slate-300 leading-relaxed text-lg">{project.overview}</p>
        </section>

        {/* How it was built */}
        <section className="mb-12">
          <h2 className="text-xs font-mono text-slate-500 tracking-[0.25em] uppercase mb-6">
            How It Was Built
          </h2>
          <div className="space-y-8">
            {project.sections.map((s) => (
              <div
                key={s.heading}
                className={`rounded-2xl p-6 bg-white/[0.03] border ${project.border}`}
              >
                <h3 className="font-bold text-white mb-3">{s.heading}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-12">
          <h2 className="text-xs font-mono text-slate-500 tracking-[0.25em] uppercase mb-6">
            Tech Stack
          </h2>
          <div className="space-y-4">
            {project.tech.map((group) => (
              <div key={group.label} className="flex flex-col sm:flex-row sm:items-start gap-3">
                <span className="text-xs font-mono text-slate-500 w-28 shrink-0 pt-1.5 uppercase tracking-widest">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className={`text-xs px-3 py-1.5 rounded-full font-medium ${project.pill}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Links */}
        <div className="flex flex-wrap gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r ${project.gradient} hover:shadow-lg transition-all duration-300 flex items-center gap-2`}
          >
            <GitHubIcon />
            View on GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-semibold text-white border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all flex items-center gap-2"
            >
              <ExternalIcon />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
