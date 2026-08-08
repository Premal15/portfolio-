import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="px-5 py-10 border-t border-border">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-medium text-ink text-sm">{profile.name}</p>
          <p className="font-mono text-xs text-faint">{profile.role}</p>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-ink transition-colors">
            Email
          </a>
        </div>

        <p className="font-mono text-[11px] text-faint">
          © {new Date().getFullYear()} {profile.name} · Built with React
        </p>
      </div>
    </footer>
  )
}
