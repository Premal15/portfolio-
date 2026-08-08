import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'
import { education, experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="px-5 py-28 border-t border-border">
      <div className="max-w-content mx-auto">
        <RouteLabel path="/experience" />
        <Reveal>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-14">
            Work history
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border hidden sm:block" />
          <div className="space-y-12">
            {experience.map((e, i) => (
              <Reveal key={e.role + e.duration} delay={i * 0.08}>
                <div className="relative sm:pl-10">
                  <span className="hidden sm:block absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-bg border-2 border-accent" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
                    <h3 className="font-display font-medium text-lg text-ink">{e.role}</h3>
                    <span className="font-mono text-xs text-faint">{e.duration}</span>
                  </div>
                  <p className="font-mono text-[13px] text-accent mb-4">{e.company}</p>
                  <ul className="space-y-2.5">
                    {e.points.map((p) => (
                      <li key={p} className="text-muted text-sm leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-faint">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 pt-8 border-t border-border">
            <p className="font-mono text-xs text-faint mb-1">Education</p>
            <p className="text-ink text-sm">
              {education.degree} — {education.school}
              <span className="text-faint"> · {education.duration}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
