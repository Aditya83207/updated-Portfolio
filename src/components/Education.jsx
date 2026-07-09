const entries = [
  {
   
    degree: 'B.E. in Computer Engineering',
    institution: 'Government Engineering College, Modasa',
    location: 'Aravalli, Gujarat',
    range: '2024 — 2028',
    cgpa: '8.53/10',
    current: true,
  },
  {
    hash: 'd7b8e41',
    degree: 'Higher Secondary Certificate (Science)',
    institution: 'Swami Vivekanand English Medium School',
    location: 'Ankleshwar, Gujarat',
    range: '2022 — 2024',
    percentage: '73.69%',
    current: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-content px-6 py-20">
      <div className="flex items-baseline justify-between border-b border-line pb-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Education
        </h2>

        <span className="font-mono text-xs uppercase tracking-widest text-slate">
          years
        </span>
      </div>

      <ol className="mt-2">
        {entries.map((entry) => (
          <li
            key={entry.hash}
            className="group flex gap-4 border-b border-line py-6 sm:gap-8"
          >
           

            <div className="flex-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {entry.degree}
                </h3>

                <span className="text-sm text-slate">
                  @ {entry.institution}
                </span>

                {entry.current && (
                  <span className="rounded-full bg-signal-tint px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-signal">
                    CURRENT
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-slate">{entry.location}</p>

              <p className="mt-2 font-body text-sm leading-relaxed text-slate">
                {entry.cgpa ? (
                  <>
                    CGPA: <span className="font-mono text-ink">{entry.cgpa}</span>
                  </>
                ) : (
                  <>
                    Percentage:{' '}
                    <span className="font-mono text-ink">
                      {entry.percentage}
                    </span>
                  </>
                )}
              </p>
            </div>

            <div className="hidden shrink-0 pt-1 font-mono text-xs text-slate sm:block">
              {entry.range}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}