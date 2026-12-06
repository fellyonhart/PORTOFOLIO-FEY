import Link from 'next/link'
import AboutPortrait from '@/components/common/AboutPortrait'
import JourneyTimeline from '@/components/common/JourneyTimeline'
import TechIcon from '@/components/common/TechIcon'
import WorkProcess from '@/components/common/WorkProcess'
import { profile } from '@/data/profile'
import { skills } from '@/data/skills'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | Feyy.Dev',
  description:
    'Meet Fitra Pradipta, the web developer behind Feyy.Dev: a PPLG student who learns by building complete projects with Next.js, React, and TypeScript.',
  openGraph: {
    title: 'About Fitra Pradipta | Feyy.Dev',
    description: 'A web developer who learns by building complete projects.',
  },
}

const approach = [
  {
    verb: 'I plan',
    text: 'Start from a clear goal and a simple flowchart, so the build has a direction.',
  },
  {
    verb: 'I design',
    text: 'Shape clean, responsive interfaces with the user in mind.',
  },
  {
    verb: 'I build',
    text: 'Write the front end and back end with React, Next.js, and Node.js.',
  },
  {
    verb: 'I test',
    text: 'Check each page and flow before it goes live.',
  },
  {
    verb: 'I ship',
    text: 'Deploy with version control and a repeatable workflow.',
  },
]

const facts = [
  ['Location', profile.location ?? 'Indonesia'],
  ['Studying', 'PPLG, SMK Wikrama Bogor'],
  ['Focus', 'Web & Android Development'],
]

export default function About() {
  return (
    <section className="mx-auto max-w-5xl space-y-28 py-12 text-ink">
      {/* ── Intro ── */}
      <div data-section-reveal>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-ice">{'// about'}</span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <AboutPortrait name={profile.name} />

          <div className="flex flex-col gap-6">
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              I’m Fitra
            </h1>
            <h2 className="text-xl font-semibold text-muted md:text-2xl">
              A web developer who learns by building.
            </h2>

            <div className="space-y-4 border-l-2 border-ice/30 pl-5 text-muted">
              <p className="text-sm leading-relaxed md:text-base">
                {profile.introduction.map(({ text, emphasis }, i) =>
                  emphasis ? (
                    <span key={i} className="font-semibold text-ink">
                      {text}
                    </span>
                  ) : (
                    <span key={i}>{text}</span>
                  ),
                )}
              </p>
              {profile.biography.map((para, i) => (
                <p key={i} className="text-sm leading-relaxed md:text-base">
                  {para.map(({ text, emphasis }, j) =>
                    emphasis ? (
                      <span key={j} className="font-semibold text-ink">
                        {text}
                      </span>
                    ) : (
                      <span key={j}>{text}</span>
                    ),
                  )}
                </p>
              ))}
            </div>

            <dl className="grid grid-cols-2 gap-3">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-line-2 bg-bg-2 p-3"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-ice">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* ── How I work ── */}
      <div data-section-reveal>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ice">
          {'// how I work'}
        </p>
        <h2 className="mb-10 text-2xl font-bold md:text-4xl">
          From idea to live site
        </h2>

        <WorkProcess items={approach} />
      </div>

      {/* ── Journey ── */}
      <div data-section-reveal>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ice">
          {'// journey'}
        </p>
        <h2 className="mb-10 text-2xl font-bold md:text-4xl">
          {profile.headings.experience}
        </h2>

        <JourneyTimeline />
      </div>

      {/* ── Skills ── */}
      <div data-section-reveal>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ice">
          {'// skills'}
        </p>
        <h2 className="mb-10 text-2xl font-bold md:text-4xl">
          {profile.headings.skills}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <SkillGroup
            category="Languages"
            items={['JavaScript', 'TypeScript', 'Python', 'C++']}
            allSkills={skills}
          />
          <SkillGroup
            category="Frameworks"
            items={['React', 'NextJS', 'Express', 'NodeJS']}
            allSkills={skills}
          />
          <SkillGroup
            category="Tools & Data"
            items={['Tailwind', 'Framer', 'SQLite', 'MongoDB']}
            allSkills={skills}
          />
          <SkillGroup
            category="Animation & Build"
            items={['GSAP', 'Lenis', 'Vite']}
            allSkills={skills}
          />
        </div>
      </div>

      {/* ── CTA ── */}
      <div
        data-section-reveal
        className="flex flex-col items-start gap-5 rounded-2xl border border-line bg-card p-8 shadow-soft md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h2 className="text-xl font-bold md:text-2xl">
            Have a project in mind?
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted md:text-base">
            Tell me what you need and when you’d like it live. I’ll reply with
            next steps.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl border border-ice bg-ice px-5 py-3 text-sm font-semibold text-bg shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-transparent hover:text-ice"
        >
          <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
          Start a project
        </Link>
      </div>
    </section>
  )
}

function SkillGroup({
  category,
  items,
  allSkills,
}: {
  category: string
  items: string[]
  allSkills: { name: string }[]
}) {
  const filtered = allSkills.filter((s) => items.includes(s.name))

  return (
    <div className="rounded-lg border border-line-2 bg-bg-2 p-5">
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-ice">
        {category}
      </p>
      <div className="flex flex-wrap gap-2">
        {filtered.map(({ name }) => (
          <span key={name} className="tech-badge">
            <TechIcon name={name} />
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
