type SkillPillProps = {
  skill: string;
};

export default function SkillPill({ skill }: SkillPillProps) {
  return (
    <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-400/30 hover:text-white">
      {skill}
    </span>
  );
}
