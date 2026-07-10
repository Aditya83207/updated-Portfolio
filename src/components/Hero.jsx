import profile from "../components/assets/Profile.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-content px-6 py-16 sm:py-24"
    >
      <div className="grid items-center gap-16 lg:grid-cols-2">
        {/* Left Side */}
        <div>
          <div className="reveal flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-good opacity-60"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-good"></span>
            </span>
            Available for New Opportunities
          </div>

          <h1
            className="reveal mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Aditya Gupta,
            <br />
            Computer Engineering Student Building Fast, Modern Frontends
            <span className="text-signal cursor-blink">_</span>
          </h1>

          <p
            className="reveal mt-6 max-w-xl font-body text-base leading-relaxed text-slate sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Computer Engineering student (CGPA: 8.53/10) with a strong
            foundation in Java, Data Structures & Algorithms, HTML, CSS,
            JavaScript, and React.js. Passionate about front-end development
            and building responsive, user-friendly web applications.
          </p>

          <div
            className="reveal mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "240ms" }}
          >
            {/* View Projects */}
            <a
              href="#projects"
              className="rounded-full bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition hover:opacity-90"
            >
              View Projects
            </a>

            {/* Download Resume */}
            <a
  href="https://drive.google.com/file/d/1gpUiQCz2oBPwHy1w5z7Q8_AiaLMaxeFS/view?usp=drive_link"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition hover:border-ink hover:bg-white/5"
>
  View Resume
</a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute inset-0 rounded-full bg-signal opacity-20 blur-3xl"></div>

            {/* Profile Image */}
            <img
              src={profile}
              alt="Aditya Gupta"
              className="relative h-80 w-80 rounded-full border-4 border-line object-cover shadow-2xl transition duration-300 hover:scale-105 lg:h-[420px] lg:w-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
