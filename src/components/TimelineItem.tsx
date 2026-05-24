type TimelineItemProps = {
  item: {
    role: string;
    company: string;
    year: string;
    description: string;
    accent: string;
  };
};

export default function TimelineItem({ item }: TimelineItemProps) {
  return (
    <div className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-glass-ink p-6 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-white/5">
      <div className="absolute -left-3 top-4 h-16 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-transparent opacity-90" />
      <div className="relative">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/80">{item.year}</p>
        <h3 className="mt-4 text-xl font-semibold text-white">{item.role}</h3>
        <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-400">{item.company}</p>
        <p className="mt-4 text-slate-300 leading-7">{item.description}</p>
        <span className="mt-6 inline-flex rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {item.accent}
        </span>
      </div>
    </div>
  );
}
