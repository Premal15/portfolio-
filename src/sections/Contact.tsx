import { useState, useRef, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import Reveal from '../components/Reveal'
import RouteLabel from '../components/RouteLabel'
import { profile } from '../data/profile'

// ─── EmailJS credentials ────────────────────────────────────────────────────
// 1. Sign up at https://www.emailjs.com  (free – 200 emails/month)
// 2. Create an Email Service  → copy the Service ID  → paste below
// 3. Create an Email Template → copy the Template ID → paste below
//    Template variables used: {{from_name}}, {{from_email}}, {{message}}
// 4. Go to Account → API Keys → copy the Public Key → paste below
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  ?? 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  ?? 'YOUR_PUBLIC_KEY'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name    = String(form.get('from_name')  || '').trim()
    const email   = String(form.get('from_email') || '').trim()
    const message = String(form.get('message')    || '').trim()

    // Client-side validation
    const nextErrors: Record<string, string> = {}
    if (!name) nextErrors.name = 'Name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (message.length < 10) nextErrors.message = 'Message should be at least 10 characters.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length !== 0) return

    setStatus('sending')
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        { publicKey: EMAILJS_PUBLIC_KEY },
      )
      setStatus('sent')
      formRef.current?.reset()
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-5 py-28 border-t border-border">
      <div className="max-w-content mx-auto">
        <RouteLabel method="POST" path="/contact" />

        <div className="grid lg:grid-cols-2 gap-14">
          {/* ── Left column ── */}
          <Reveal>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-5">
              Let's build something useful.
            </h2>
            <p className="text-muted text-[15px] leading-relaxed max-w-sm mb-10">
              Open to full-time Full Stack roles. The fastest way to reach me
              is email — happy to walk through any project in more depth.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-ink hover:text-accent transition-colors text-sm"
              >
                <Mail size={16} className="text-faint" /> {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-ink hover:text-accent transition-colors text-sm"
              >
                <LinkedinIcon size={16} className="text-faint" /> LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-ink hover:text-accent transition-colors text-sm"
              >
                <GithubIcon size={16} className="text-faint" /> GitHub
              </a>
            </div>
          </Reveal>

          {/* ── Right column ── */}
          <Reveal delay={0.1}>
            {status === 'sent' ? (
              <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8 flex flex-col gap-3">
                <CheckCircle size={28} className="text-green-400" />
                <p className="font-mono text-xs text-green-400">200 OK — Message delivered</p>
                <p className="text-ink text-sm leading-relaxed">
                  Thanks for reaching out! I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 self-start text-xs text-faint hover:text-ink underline underline-offset-2 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block font-mono text-xs text-faint mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    className="w-full rounded-lg bg-surface border border-border px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-accent/60 outline-none transition-colors"
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <p id="name-error" className="text-xs text-red-400 mt-1.5">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-faint mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="from_email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-lg bg-surface border border-border px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-accent/60 outline-none transition-colors"
                    placeholder="you@company.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block font-mono text-xs text-faint mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-lg bg-surface border border-border px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-accent/60 outline-none transition-colors resize-none"
                    placeholder="What are you building?"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <p id="message-error" className="text-xs text-red-400 mt-1.5">{errors.message}</p>}
                </div>

                {/* Error banner */}
                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3">
                    <AlertCircle size={15} className="text-red-400 shrink-0" />
                    <p className="text-xs text-red-400">
                      Failed to send. Please try again or email me directly.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-bg font-medium text-sm hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    'Send message'
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
