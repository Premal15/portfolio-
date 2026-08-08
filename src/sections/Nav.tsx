import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`max-w-content mx-auto px-5 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled ? 'bg-surface/80 backdrop-blur-xl border border-border py-2.5 px-4 shadow-lg shadow-black/20' : ''
        }`}
      >
        <a href="#top" className="font-display font-semibold text-ink tracking-tight">
          PT<span className="text-accent">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[13px] text-muted hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="font-mono text-[13px] px-4 py-2 rounded-full bg-ink text-bg hover:bg-accent hover:text-ink transition-colors"
          >
            Let's Talk
          </a>
        </div>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden text-ink"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mx-5 mt-2 rounded-2xl border border-border bg-surface/95 backdrop-blur-xl p-5 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-muted hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="font-mono text-sm text-center px-4 py-2.5 rounded-full bg-ink text-bg"
          >
            Let's Talk
          </a>
        </div>
      )}
    </header>
  )
}
