import { useState } from 'react'
import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'
import { skillGroups } from '../data/skills'

export default function Skills() {
  const [active, setActive] = useState<{ group: number; skill: number } | null>({ group: 0, skill: 0 })

  const activeSkill =
    active !== null ? skillGroups[active.group].skills[active.skill] : null

  return (
    <section id="skills" className="px-5 py-28 border-t border-border">
      <div className="max-w-content mx-auto">
        <RouteLabel path="/skills" />
        <Reveal>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4">
            Technical skills
          </h2>
          <p className="text-muted text-sm mb-14 max-w-lg">
            Hover a technology to see where it's actually been used.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[1fr_320px] gap-10">
          <div className="space-y-10">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.label} delay={gi * 0.04}>
                <div>
                  <p className="font-mono text-xs text-faint mb-3">{group.route}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => {
                      const isActive = active?.group === gi && active?.skill === si
                      return (
                        <button
                          key={skill.name}
                          onMouseEnter={() => setActive({ group: gi, skill: si })}
                          onFocus={() => setActive({ group: gi, skill: si })}
                          className={`px-3.5 py-2 rounded-lg text-sm border transition-colors ${
                            isActive
                              ? 'border-accent/60 bg-accent/10 text-ink'
                              : 'border-border bg-surface/40 text-muted hover:text-ink hover:border-accent/30'
                          }`}
                        >
                          {skill.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="lg:sticky lg:top-28 h-fit">
            <div className="rounded-2xl border border-border bg-surface/60 p-6 min-h-[180px]">
              {activeSkill ? (
                <>
                  <p className="font-mono text-xs text-accent mb-2">{activeSkill.name}</p>
                  <p className="text-ink text-sm leading-relaxed mb-4">{activeSkill.detail}</p>
                  <p className="font-mono text-[11px] text-faint uppercase tracking-wide">Used in</p>
                  <p className="text-muted text-sm mt-1">{activeSkill.project}</p>
                </>
              ) : (
                <p className="text-faint text-sm">Hover a skill to see details.</p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
