import { Link } from "react-router-dom";
import { NAV_LINKS } from "../data/content";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-ink py-32">
      <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-lime/10 blur-[130px]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-lime/70">
          Error 404
        </p>
        <h1 className="font-display mt-6 text-[clamp(4rem,14vw,10rem)] leading-[0.85] text-bone">
          Page <span className="accent-italic text-lime">not</span> found
        </h1>
        <p className="mx-auto mt-7 max-w-lg text-lg leading-relaxed text-bone/55">
          Looks like you've followed a broken link or entered a URL that doesn't
          exist on this site. Let's get you back on track.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-all hover:-translate-y-0.5"
          >
            Back to Home
            <span
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          <Link
            to="/contact-us"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-bone transition-all hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
          >
            Contact Us
          </Link>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-bone/35">
            Popular pages
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-bone/60 transition hover:border-lime hover:text-lime"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
