export default function ContactCard() {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-glass-ink p-10 shadow-soft backdrop-blur-xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Let&apos;s build something future-ready together.</h2>
          <p className="mt-4 max-w-2xl text-slate-300 leading-7">
            I&apos;m available for AI strategy, consulting, product innovation, and transformation engagements. Connect for collaboration, mentorship, or investment conversations.
          </p>
        </div>
        <a
          href="mailto:jitendra.veer@example.com"
          className="inline-flex rounded-full bg-cyan-400 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Email Me
        </a>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-[#0b1223]/80 p-5">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Email</p>
          <p className="mt-3 text-lg font-semibold text-white">jitendra.veer@example.com</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#0b1223]/80 p-5">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Availability</p>
          <p className="mt-3 text-lg font-semibold text-white">Open for new consulting and AI projects</p>
        </div>
      </div>
    </div>
  );
}
