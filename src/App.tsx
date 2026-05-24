import SectionHeading from './components/SectionHeading';
import TimelineItem from './components/TimelineItem';
import SkillPill from './components/SkillPill';
import ProjectCard from './components/ProjectCard';
import ContactCard from './components/ContactCard';
import { education, experience, interests, skills } from './data/portfolio';

const sections = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

function App() {
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#030510]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="text-sm font-semibold tracking-[0.2em] text-slate-200/80">Jitendra Veer</div>
          <nav className="hidden space-x-6 text-sm text-slate-300 md:flex">
            {sections.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:border-cyan-300/40 hover:bg-cyan-400/15"
          >
            Let&apos;s talk
          </a>
        </div>
      </header>

      <main className="relative overflow-hidden px-6 pt-28 pb-24 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_30%)]" />
        <section className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-cyan-200 backdrop-blur-xl">
                AI | Strategy | Growth
              </div>
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Jitendra Veer</p>
                <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  PGDM BM Candidate at XLRI | Ex-AI Associate Consultant at ZS Associates | Mechanical Engineer from NIT Warangal
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  I am passionate about AI, strategy, consulting, business transformation, investing, and technology-led innovation. I enjoy solving complex business problems, building impactful ideas, and exploring the intersection of AI, business, and product thinking.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Contact Me
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/30 hover:text-cyan-200"
                >
                  View Experience
                </a>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_40%)] blur-3xl" />
              <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-2xl">
                <div className="space-y-6">
                  <div className="rounded-[1.75rem] border border-white/10 bg-[rgba(15,23,42,0.72)] p-6 shadow-glow">
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Portfolio snapshot</p>
                    <div className="mt-6 space-y-4 text-slate-300">
                      <p>AI-driven strategy, product design, and business transformation with a premium, future-ready aesthetic.</p>
                      <p>Empowering startups and consulting teams through technology-led change.</p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-[#0c1220]/80 p-5">
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Strength</p>
                      <p className="mt-3 text-lg font-semibold text-white">Complex problem solving</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-[#0c1220]/80 p-5">
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Focus</p>
                      <p className="mt-3 text-lg font-semibold text-white">AI & strategy convergence</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-24 mx-auto max-w-6xl">
          <SectionHeading title="About Me" subtitle="Designing modern AI-led portfolio experiences with a premium consulting edge." />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] border border-white/10 bg-glass-ink p-8 shadow-soft backdrop-blur-xl">
              <p className="text-slate-300 leading-8">
                I am driven by curiosity, continuous learning, leadership, and creating meaningful impact through technology and education. I enjoy solving complex business problems, building impactful ideas, and exploring the intersection of AI, business, and product thinking.
              </p>
            </div>
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-glass-slate p-8 shadow-soft backdrop-blur-xl">
              <div>
                <h3 className="text-sm uppercase tracking-[0.28em] text-cyan-200/75">Values</h3>
                <p className="mt-3 text-slate-300">Clarity, creativity, collaboration, and results-focused execution in AI and consulting engagement.</p>
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-[0.28em] text-cyan-200/75">Approach</h3>
                <p className="mt-3 text-slate-300">Combine business strategy with product sensibility to craft outcomes that scale and resonate.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="mt-28 mx-auto max-w-6xl">
          <SectionHeading title="Experience Timeline" subtitle="Career milestones across consulting, AI, and business transformation." />
          <div className="space-y-4">
            {experience.map((item) => (
              <TimelineItem key={item.company} item={item} />
            ))}
          </div>
        </section>

        <section id="education" className="mt-28 mx-auto max-w-6xl">
          <SectionHeading title="Education" subtitle="Frameworks, credentials, and academic milestones." />
          <div className="grid gap-6 lg:grid-cols-2">
            {education.map((item) => (
              <div key={item.institution} className="rounded-[1.75rem] border border-white/10 bg-glass-ink p-6 shadow-soft backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/75">{item.year}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.institution}</h3>
                <p className="mt-2 text-slate-300">{item.degree}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-28 mx-auto max-w-6xl">
          <SectionHeading title="Projects & Interests" subtitle="Areas of exploration, AI concepts, and strategic builds." />
          <div className="grid gap-6 lg:grid-cols-3">
            {interests.map((item) => (
              <ProjectCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="skills" className="mt-28 mx-auto max-w-6xl">
          <SectionHeading title="Skills" subtitle="Tools, frameworks, and strategic capabilities." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <SkillPill key={skill} skill={skill} />
            ))}
          </div>
        </section>

        <section id="contact" className="mt-28 mx-auto max-w-6xl pb-16">
          <ContactCard />
        </section>
      </main>
    </div>
  );
}

export default App;
