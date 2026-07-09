import { useState } from 'react'

const EMAIL = 'adityagupta567678@example.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable; the visible email text still works.
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-content px-6 py-24">
      <div className="rounded-2xl border border-line bg-signal-tint px-8 py-14 text-center sm:px-16">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">
          get in touch
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Have a project in mind? Let's talk.
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-slate">
          Open to freelance work and full-time roles. I usually reply within a
          day.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={copyEmail}
            className="rounded-full bg-ink px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-paper transition-opacity hover:opacity-85"
          >
            {copied ? 'copied!' : EMAIL}
          </button>
          <a
            href="https://github.com/Aditya83207"
            className="rounded-full border border-line px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-ink"
          >
            github
          </a>
          <a
            href="https://www.linkedin.com/in/aditya-gupta-7b0073317/"
            className="rounded-full border border-line px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-ink"
          >
            linkedin
          </a>
        </div>
      </div>
    </section>
  )
}
