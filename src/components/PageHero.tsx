import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Eyebrow, Reveal } from "./ui";

type Crumb = { label: string; to?: string };

type PageHeroProps = {
  index: string;
  label: string;
  title: ReactNode;
  lead?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

export default function PageHero({
  index,
  label,
  title,
  lead,
  crumbs = [],
  children,
}: PageHeroProps) {
  return (
    <section
      data-glow
      className="relative isolate overflow-hidden bg-[#0d1c2e] pb-16 pt-32 text-white sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-44"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(239,75,63,0.16),transparent_38%),radial-gradient(circle_at_4%_92%,rgba(44,74,158,0.2),transparent_34%)]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        {crumbs.length > 0 && (
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/42"
            >
              <Link
                to="/"
                className="transition-colors hover:text-lime"
              >
                Home
              </Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-2">
                  <ChevronRight size={11} />
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-lime">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-lime">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        <Reveal>
          <Eyebrow index={index} label={label} />
        </Reveal>

        <Reveal delay={90}>
          <h1 className="mt-6 max-w-4xl font-sans text-[clamp(2.5rem,5.6vw,5.2rem)] font-bold leading-[1.02] tracking-[-0.052em] text-white">
            {title}
          </h1>
        </Reveal>

        {lead && (
          <Reveal delay={170}>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              {lead}
            </p>
          </Reveal>
        )}

        {children && (
          <Reveal delay={240}>
            <div className="mt-10">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
