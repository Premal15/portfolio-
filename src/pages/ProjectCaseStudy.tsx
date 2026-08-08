import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'

/** A small glowing packet traveling down the connector — a lightweight, CSS-only
 *  stand-in for the "data packets moving through the architecture" idea, without
 *  the cost of a dedicated 3D scene per case study. Respects prefers-reduced-motion
 *  via the global rule in index.css. */
function DataFlowConnector() {
  return (
    <div className="relative w-px h-7 ml-6 bg-border overflow-hidden">
      <span className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_2px_rgba(91,124,250,0.6)] animate-flow-down" />
    </div>
  )
}

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <div className="max-w-content mx-auto px-5 pt-40 pb-28">
        <p className="text-muted">Project not found.</p>
        <Link to="/" className="text-accent font-mono text-sm">
          ← Back home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-content mx-auto px-5 pt-32 pb-28">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-ink transition-colors mb-10"
      >
        <ArrowLeft size={14} /> back to projects
      </Link>

      <RouteLabel path={`/projects/${project.slug}`} />

      <Reveal>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl mb-3">{project.name}</h1>
        <p className="text-muted text-lg mb-3">{project.tagline}</p>
        <p className="font-mono text-xs text-accent mb-10">{project.role}</p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="flex flex-wrap gap-2 mb-14">
          {project.stack.map((t) => (
            <span key={t} className="font-mono text-[11px] px-2.5 py-1.5 rounded-md border border-border text-muted">
              {t}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <Reveal>
          <h2 className="font-display text-sm font-semibold text-faint uppercase tracking-wide mb-3">Overview</h2>
          <p className="text-ink text-[15px] leading-relaxed">{project.overview}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-sm font-semibold text-faint uppercase tracking-wide mb-3">Problem</h2>
          <p className="text-ink text-[15px] leading-relaxed">{project.problem}</p>
        </Reveal>
      </div>

      <Reveal>
        <h2 className="font-display text-sm font-semibold text-faint uppercase tracking-wide mb-5">My contribution</h2>
        <ul className="space-y-3 mb-16">
          {project.contribution.map((c) => (
            <li key={c} className="text-muted text-[15px] leading-relaxed pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-faint">
              {c}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <h2 className="font-display text-sm font-semibold text-faint uppercase tracking-wide mb-5">Architecture</h2>
        <div className="rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 mb-16">
          <div className="flex flex-col items-start gap-0">
            {project.architecture.map((layer, i) => (
              <div key={layer} className="flex flex-col items-start">
                <span className="font-mono text-sm px-4 py-2.5 rounded-lg border border-border bg-surface text-ink">
                  {layer}
                </span>
                {i < project.architecture.length - 1 && <DataFlowConnector />}
              </div>
            ))}
          </div>
          <p className="font-mono text-[11px] text-faint mt-2 pl-4">
            request/response flowing through the stack
          </p>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="font-display text-sm font-semibold text-faint uppercase tracking-wide mb-5">Key features</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-16">
          {project.features.map((f) => (
            <div key={f} className="rounded-xl border border-border bg-surface/40 px-4 py-3 text-sm text-ink">
              {f}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="font-display text-sm font-semibold text-faint uppercase tracking-wide mb-5">Challenges & solutions</h2>
        <div className="space-y-5 mb-16">
          {project.challenges.map((c) => (
            <div key={c.challenge} className="rounded-2xl border border-border p-6">
              <p className="font-mono text-[11px] text-faint uppercase tracking-wide mb-1">Challenge</p>
              <p className="text-ink text-sm leading-relaxed mb-4">{c.challenge}</p>
              <p className="font-mono text-[11px] text-accent uppercase tracking-wide mb-1">Solution</p>
              <p className="text-muted text-sm leading-relaxed">{c.solution}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-dashed border-border p-6 text-center">
          <p className="text-faint text-sm font-mono">
            [PLACEHOLDER] Add screenshots to /public/projects/{project.slug}/ and a live/GitHub link when available.
          </p>
        </div>
      </Reveal>
    </div>
  )
}
