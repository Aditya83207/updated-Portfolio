const groups = [
  { label: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Redux'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Redis'] },
  { label: 'Tooling', items: ['Docker', 'Git', 'Vite', 'Playwright'] },
]

export default function Stack() {
  return (
    <section id="skills" className="mx-auto max-w-content px-6 py-20">
      <div className="flex items-baseline justify-between border-b border-line pb-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Skills
        </h2>
        <span className="font-mono text-xs uppercase tracking-widest text-slate">
          tools I reach for
        </span>
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-4">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-signal">
              {group.label}
            </h3>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="font-body text-sm text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
