import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'
import { capabilities, profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="px-5 py-28 border-t border-border">
      <div className="max-w-content mx-auto">
        <RouteLabel path="/about" />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <Reveal>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-tight">
              Turning ideas into production-ready applications.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted leading-relaxed text-[15px]">{profile.summary}</p>
            <p className="text-muted leading-relaxed text-[15px] mt-4">
              Skilled in MongoDB schema design and indexing, JWT/OAuth
              authentication, and role-based access control. Experienced
              across the full stack — from database design through Angular
              front-end delivery and React Native mobile development — with a
              focus on performance, security, and clean architecture.
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.05}>
              <div className="h-full p-6 rounded-2xl border border-border bg-surface/40 hover:bg-surface hover:border-accent/30 transition-colors">
                <h3 className="font-display font-medium text-ink mb-2">{c.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
