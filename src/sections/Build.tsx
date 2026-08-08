import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'
import { philosophy } from '../data/profile'

const build = [
  { title: 'Full-stack applications', body: 'Modern web applications from database to frontend, shipped to production servers.' },
  { title: 'REST APIs', body: 'Scalable, documented APIs with authentication, validation, and business logic — 42+ endpoints and counting.' },
  { title: 'Real-time systems', body: 'Socket.IO based chat and live updates, with unread tracking and notification delivery.' },
  { title: 'Mobile applications', body: 'Cross-platform apps with React Native (Expo), sharing backend infrastructure with the web client.' },
  { title: 'Third-party integrations', body: 'Stripe payments, AWS S3 storage, Firebase push, Twilio SMS, Google Maps, and OAuth.' },
  { title: 'ERP & internal tools', body: 'Role-gated business systems — order tracking, invoicing, reporting — built end to end.' },
]

export default function Build() {
  return (
    <section className="px-5 py-28 border-t border-border">
      <div className="max-w-content mx-auto">
        <RouteLabel path="/what-i-build" />
        <Reveal>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-14">What I build</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
          {build.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 0.05}>
              <div className="h-full p-6 rounded-2xl border border-border bg-surface/40 hover:bg-surface hover:border-accent/30 transition-colors">
                <h3 className="font-display font-medium text-ink mb-2">{b.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <RouteLabel path="/philosophy" />
        <Reveal>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-14">Engineering principles</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {philosophy.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06}>
              <div className="flex gap-4">
                <span className="font-mono text-xs text-accent pt-1">/</span>
                <div>
                  <h3 className="font-display font-medium text-ink mb-1.5">{p.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
