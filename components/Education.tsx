import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Academic" title="Education" />

        <div className="mt-16 space-y-6">
          <div className="relative rounded-2xl p-8 bg-white/[0.03] border border-amber-500/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 font-medium">
                    Expected May 2027
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 font-medium">
                    CAS Presidential Honors Scholar
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  New York University
                </h3>
                <p className="text-slate-400 mb-5">College of Arts and Sciences</p>

                <div className="space-y-2 text-sm">
                  <p className="text-slate-300">
                    <span className="text-amber-400 font-medium">Major:</span>{" "}
                    Data Science
                  </p>
                  <p className="text-slate-300">
                    <span className="text-amber-400 font-medium">Minor:</span>{" "}
                    Mathematics · Web Programming and Applications
                  </p>
                  <p className="text-slate-400">
                    <span className="text-slate-300 font-medium">Coursework:</span>{" "}
                    Data Structures · Linear Algebra · Principles of Data Science
                    (I, II) · Microeconomics · Macroeconomics
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                  <span className="text-2xl font-black text-amber-400">NYU</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 bg-white/[0.03] border border-pink-500/20">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h4 className="font-semibold text-white">Likelion NYU</h4>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Data Study Team Executive Member
                  </p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-pink-500/10 text-pink-300 shrink-0">
                  Jan 2026 – Present
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Promoting coding and AI literacy in NYU&apos;s Korean student
                community. Developing Power BI visualizations and preparing for
                Power BI certification.
              </p>
            </div>

            <div className="rounded-2xl p-6 bg-white/[0.03] border border-emerald-500/20">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h4 className="font-semibold text-white">
                    Korean International Student Organization
                  </h4>
                  <p className="text-slate-500 text-xs mt-0.5">
                    K-Culture Affairs Department Executive Member
                  </p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 shrink-0">
                  Jan 2023 – Present
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Coordinating with NYU East Asian Studies to teach Korean language
                and writing monthly newsletters on Korean culture for NYU
                students.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
