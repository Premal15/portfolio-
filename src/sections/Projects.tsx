import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'
import TiltCard from '../components/TiltCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="px-5 py-28 border-t border-border">
      <div className="max-w-content mx-auto">
        <RouteLabel path="/projects" />
        <Reveal>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-14">
            Featured work
          </h2>
        </Reveal>

        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <TiltCard className="group rounded-2xl">
                <Link
                  to={`/projects/${p.slug}`}
                  className="block rounded-2xl border border-border bg-surface/40 group-hover:bg-surface group-hover:border-accent/30 transition-colors p-7 sm:p-9"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-xs text-faint mb-2">0{i + 1} / {String(projects.length).padStart(2, '0')}</p>
                      <h3 className="font-display font-semibold text-2xl sm:text-3xl text-ink mb-2">
                        {p.name}
                      </h3>
                      <p className="text-muted text-sm mb-5">{p.tagline}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.stack.slice(0, 6).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[11px] px-2 py-1 rounded-md border border-border text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="shrink-0 w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
