type ProjectItem = {
  title: string;
  description: string;
  label: string;
};

type ProjectCardProps = {
  item: ProjectItem;
};

export default function ProjectCard({ item }: ProjectCardProps) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-glass-slate p-6 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-white/10">
      <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">{item.label}</p>
      <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
      <p className="mt-4 text-slate-300 leading-7">{item.description}</p>
    </div>
  );
}
