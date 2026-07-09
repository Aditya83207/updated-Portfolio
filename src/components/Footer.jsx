export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-3 font-mono text-xs text-slate sm:flex-row">
        <span>© {new Date().getFullYear()} Aditya Gupta</span>
        <span>built with React &amp; Tailwind CSS</span>
      </div>
    </footer>
  )
}
