import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PROCESS, PROJECTS, STATISTICS } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

const pillars = [
  {
    number: "01",
    title: "Discover",
    text: "We listen first — understanding your goals, challenges and opportunities.",
  },
  {
    number: "02",
    title: "Interact",
    text: "We shape the right roadmap together and keep communication clear.",
  },
  {
    number: "03",
    title: "Engage",
    text: "We put ideas into action, measure what matters and keep improving.",
  },
];

/* ---------- dark "From ambition to action" band (home) ---------- */
export function Process() {
  return (
    <section id="how-it-works" className="scroll-mt-28 bg-bone pb-24 text-ink lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] bg-[#0f2033] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="absolute -right-22 -top-22 h-80 w-80 rounded-full bg-lime/16 blur-[85px]" />
            <div className="grain absolute inset-0" />

            <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow index="07" label="How it works" />
                <h2 className="mt-4 font-sans text-[clamp(2.1rem,3.8vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.045em]">
                  From ambition to{" "}
                  <span className="accent-italic text-lime">action.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/50">
                A simple, collaborative process that keeps your goals at the
                center of every decision.
              </p>
            </div>

            <div className="relative mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
              {pillars.map((step) => (
                <div key={step.title} className="relative bg-[#16293f] p-6 sm:p-7">
                  <span className="text-[11px] font-semibold text-lime">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-sans text-xl font-bold tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.75] text-white/50">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- full 5-step process (how it works page) ---------- */
export function ProcessSteps() {
  const [active, setActive] = useState(0);
  const step = PROCESS.steps[active];

  return (
    <section
      data-glow
      className="relative isolate overflow-hidden bg-[#0d1c2e] py-24 text-white lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_6%_28%,rgba(239,75,63,0.14),transparent_34%)]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="07b" label="Our 5-Step Process" />
          <h2 className="mt-6 max-w-2xl font-sans text-[clamp(2.3rem,4.4vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.05em]">
            Precision and <span className="accent-italic text-lime">growth</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ol className="space-y-2">
              {PROCESS.steps.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      active === i
                        ? "border-lime bg-lime text-white"
                        : "border-white/10 bg-white/[0.035] hover:border-white/22"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        active === i
                          ? "bg-white/22 text-white"
                          : "border border-white/18 text-white/70"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold">
                        {s.title}
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-5 ${
                          active === i ? "text-white/75" : "text-white/45"
                        }`}
                      >
                        {s.short}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="relative h-full rounded-[24px] border border-white/10 bg-white/[0.045] p-8 sm:p-10">
                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-lime/12 blur-[70px]" />
                <div className="relative">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lime/80">
                    Step {String(active + 1).padStart(2, "0")} / 05
                  </p>
                  <h3 className="mt-4 font-sans text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold leading-[1.1] tracking-[-0.04em]">
                    {step.title}
                  </h3>
                  <p className="mt-6 leading-[1.85] text-white/58">{step.body}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-6 flex flex-col gap-5 rounded-[24px] bg-lime p-7 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-sans text-xl font-bold leading-tight sm:text-2xl">
                    {PROCESS.cta}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80">{PROCESS.ctaBody}</p>
                </div>
                <Link
                  to="/contact-us"
                  className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5"
                >
                  {PROCESS.ctaButton}
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- statistics ---------- */
export function Statistics() {
  return (
    <section id="statistics" className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="08" label="Statistics" tone="ink" />
          <h2 className="mt-6 max-w-3xl font-sans text-[clamp(2.3rem,4.4vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.05em]">
            Numbers that <span className="accent-italic text-lime">speak</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {STATISTICS.map((s, i) => (
            <Reveal key={s.label} delay={i * 60} className="bg-bone">
              <div className="group h-full bg-white p-7 transition-colors hover:bg-ink hover:text-white sm:p-8">
                <p className="font-sans text-[clamp(2.6rem,4.4vw,3.4rem)] font-bold leading-none tracking-[-0.05em] transition-colors group-hover:text-lime">
                  {s.value}
                </p>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em]">
                  {s.label}
                </p>
                <p className="mt-2 text-[13px] leading-[1.72] text-ink/55 transition-colors group-hover:text-white/55">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- project management dashboard ---------- */
export function ProjectDashboard() {
  return (
    <section
      id="project-management"
      className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="09" label="Project Management" tone="ink" />
          <div className="mt-6 flex flex-col gap-4 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
            <h2 className="font-sans text-[clamp(2.2rem,4.2vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.05em]">
              Project Management{" "}
              <span className="accent-italic text-lime">Dashboard</span>
            </h2>
            <p className="max-w-sm text-ink/55">
              Efficiently manage your digital growth projects with us.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <article className="group h-full rounded-[22px] border border-ink/10 bg-white p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-lime/30 hover:shadow-[0_24px_52px_rgba(15,32,51,0.1)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-xl font-bold tracking-[-0.03em]">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.72] text-ink/55">
                      {p.desc}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#fdeae7] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-lime">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
                    {p.status}
                  </span>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3">
                  {[
                    ["Start Date", p.start],
                    ["End Date", p.end],
                    ["Deadline", p.deadline],
                    ["Current Time", "Live"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/35">
                        {k}
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold text-ink">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/35">
                      Progress
                    </span>
                    <span className="text-xs font-bold text-ink">{p.progress}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e7e7e2]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-lime to-[#f79b7f] transition-[width] duration-1000"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>

                <Link
                  to="/contact-us"
                  className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-ink/55 transition-all hover:gap-3.5 hover:text-lime"
                >
                  View Details
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
