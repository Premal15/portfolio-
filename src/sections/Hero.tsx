import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import HeroCanvas from '../components/HeroCanvas'
import { profile } from '../data/profile'

const endpoints = [
  'POST /api/auth/login · 200',
  'GET /api/properties/search · 200',
  'POST /api/bookings · 201',
  'GET /api/host/earnings · 200',
  'POST /api/payments/stripe · 200',
  'WS  /socket/chat · 101',
]

export default function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-28 px-5 overflow-hidden">
      <div className="max-w-content mx-auto relative">
        {/* Digital core — decorative, behind the copy, never carries content on its own */}
        <div
          className="hidden md:block absolute -top-16 right-0 w-[55%] h-[560px] z-0 pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to left, black 45%, transparent 92%)',
            WebkitMaskImage: 'linear-gradient(to left, black 45%, transparent 92%)',
          }}
          aria-hidden="true"
        >
          <HeroCanvas />
        </div>

        <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-border bg-surface/60 font-mono text-xs text-muted"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent2 status-dot" />
          200 OK · open to full-time roles
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold text-[13vw] leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem] max-w-4xl"
        >
          I build the APIs
          <br />
          your app <span className="text-accent">depends on.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-xl text-muted text-base sm:text-lg leading-relaxed"
        >
          I'm {profile.name}, a Full Stack Developer working across the{' '}
          <span className="text-ink">MEAN stack</span> and{' '}
          <span className="text-ink">React Native</span>. Primary backend
          engineer on a production rental platform — 42+ REST endpoints,
          real-time messaging, and live payment processing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-bg font-medium text-sm hover:brightness-110 transition"
          >
            View my work <ArrowUpRight size={16} />
          </a>
          <a
            href="/resume.pdf"
            download="Premal_Talpada_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-ink font-medium text-sm hover:border-accent/50 hover:bg-surface transition"
          >
            Download resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 text-muted font-medium text-sm hover:text-ink transition"
          >
            Get in touch
          </a>

          <div className="flex items-center gap-3 ml-1 pl-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-muted hover:text-ink hover:border-accent/50 transition"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-muted hover:text-ink hover:border-accent/50 transition"
            >
              <LinkedinIcon size={17} />
            </a>
          </div>
        </motion.div>
        </div>
      </div>

      {/* Endpoint ticker — subtle, grounded in real API work */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-20 border-y border-border bg-surface/40 overflow-hidden"
      >
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[...endpoints, ...endpoints].map((e, i) => (
            <span key={i} className="font-mono text-xs text-faint mx-6">
              {e}
            </span>
          ))}
        </div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hidden sm:flex absolute bottom-6 right-6 w-10 h-10 items-center justify-center rounded-full border border-border text-muted hover:text-ink transition animate-bounce"
      >
        <ArrowDown size={16} />
      </a>
    </section>
  )
}
