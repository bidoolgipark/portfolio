export default function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-mono text-slate-500 tracking-[0.25em] uppercase mb-2">
            Get in touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Let&apos;s Connect
            </span>
          </h2>

          <p className="text-slate-400 max-w-md mb-10 leading-relaxed">
            Currently seeking internships and research opportunities. Open to
            collaborations in data science, full-stack development, and AI
            applications.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="mailto:parkhyunjun1128@gmail.com"
              className="px-7 py-3.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300"
            >
              parkhyunjun1128@gmail.com
            </a>
            <a
              href="https://github.com/bidoolgipark"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-white/15 rounded-full font-semibold text-white hover:border-white/30 hover:bg-white/5 transition-all"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hyunjun-park-94b9b4266/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-white/15 rounded-full font-semibold text-white hover:border-white/30 hover:bg-white/5 transition-all"
            >
              LinkedIn
            </a>
          </div>

          <div className="flex items-center gap-4 text-slate-600 text-xs font-mono">
            <span>© 2026 Hyunjun Park</span>
            <span>·</span>
            <span>Built with Next.js + Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
