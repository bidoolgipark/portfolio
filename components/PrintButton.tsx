"use client";

export default function PrintButton() {
  return (
    <div className="flex justify-center mb-8 print:hidden">
      <button
        onClick={() => window.print()}
        className="px-7 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300"
      >
        Download PDF
      </button>
    </div>
  );
}
