const projects = [
  {
    name: 'Prepify',
    description:
      'AI-powered interview preparation platform with DSA practice, aptitude questions, and mock interview features.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
    color: 'bg-signal',
    year: '2025',
    live: 'https://prepifyy.vercel.app/',
    github: 'https://github.com/Aditya83207/Prepify',
  },
  {
    name: 'Github UserFinder',
    description:
      'Responsive Github User Founder with showing data of user using React.',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    color: 'bg-good',
    year: '2025',
    live: 'https://github-user-finder-pi-bice.vercel.app/',
    github: 'https://github.com/Aditya83207/Github-User-Finder-',
  },
  {
    name: 'Password Generator',
    description:
      'Responsive password generator with customizable length and character options built using React.',
    stack: ['React', 'JavaScript', 'CSS'],
    color: 'bg-amber-500',
    year: '2025',
    live: 'https://password-generator-beryl-zeta.vercel.app/',
    github: 'https://github.com/Aditya83207/Password-Generator',
  },
  {
    name: 'To-Do App',
    description:
      'Simple task management application to create, update, and delete daily tasks with an intuitive user interface.',
    stack: ['React', 'JavaScript', 'CSS'],
    color: 'bg-rose-500',
    year: '2025',
    live: 'https://your-todo.vercel.app',
    github: 'https://github.com/Aditya83207/flask-todo-app',
  },
];

export default function Work() {
  return (
    <section id="projects" className="mx-auto max-w-content px-6 py-20">
      <div className="flex items-baseline justify-between border-b border-line pb-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Projects
        </h2>

        <span className="font-mono text-xs uppercase tracking-widest text-slate">
          {projects.length.toString().padStart(2, '0')} Projects
        </span>
      </div>

      <div className="mt-2 grid gap-px sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.name}
            className="group border-b border-line py-8 pr-6 transition-colors sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-slate">
              <span className={`h-2 w-2 rounded-full ${project.color}`} />
              {project.year}
            </div>

            <h3 className="mt-3 font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-signal">
              {project.name}
            </h3>

            <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-slate">
              {project.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wide text-slate">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-signal-tint px-2.5 py-1 text-signal"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="mt-6 flex gap-3">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-signal px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                🚀 Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-line px-4 py-2 text-sm font-medium transition hover:bg-white/5"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}