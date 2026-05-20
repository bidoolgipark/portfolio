export default function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="flex items-end gap-6">
      <div>
        <span className="text-xs font-mono text-slate-500 tracking-[0.25em] uppercase">
          {label}
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-1">{title}</h2>
      </div>
      <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent mb-3" />
    </div>
  );
}
