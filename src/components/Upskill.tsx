import { Link } from "react-router-dom";
import { ArrowUpRight, BarChart3, Bot, Code, LineChart } from "lucide-react";
import { DATA_ANALYSIS } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

const tracks = [
  {
    number: "01",
    title: "Digital Growth",
    description:
      "Understand the channels, content and metrics that turn attention into meaningful business growth.",
    skills: ["SEO fundamentals", "Social media", "Marketing analytics"],
    icon: BarChart3,
  },
  {
    number: "02",
    title: "Web & Technology",
    description:
      "Build practical digital confidence through the tools and technologies behind modern customer experiences.",
    skills: ["Web design", "No-code tools", "Cloud essentials"],
    icon: Code,
  },
  {
    number: "03",
    title: "AI & Business Skills",
    description:
      "Learn to work smarter with practical automation, better data habits and collaborative ways of working.",
    skills: ["AI at work", "Data literacy", "Project management"],
    icon: Bot,
  },
];

export default function Upskill() {
  return (
    <section id="upskill" className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow index="04" label="Upskill" tone="ink" />
            <h2 className="mt-6 font-sans text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Skills today.
              <br />
              <span className="accent-italic text-mint">Opportunities</span>
              <br />
              tomorrow.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-ink/60 sm:text-lg">
              Skills are the bridge between potential and opportunity. We foster
              practical learning that helps people become market-ready and helps
              businesses grow with confidence.
            </p>
            <Link
              to="/contact-us"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-lime"
            >
              Build my learning path
              <span
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="space-y-4">
          {tracks.map((track, i) => {
            const Icon = track.icon;
            return (
              <Reveal key={track.title} delay={i * 90}>
                <article className="group rounded-[20px] border border-ink/10 bg-white p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-lime/30 hover:shadow-[0_22px_50px_rgba(15,32,51,0.09)] sm:p-7">
                  <div className="flex items-start gap-5">
                    <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-[#eef2fa] text-[#2c4a9e] transition-colors duration-300 group-hover:bg-lime group-hover:text-white sm:h-14 sm:w-14">
                      <Icon size={24} strokeWidth={1.7} />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-ink/30">
                            Track {track.number}
                          </p>
                          <h3 className="mt-2 font-sans text-xl font-bold tracking-[-0.03em] sm:text-2xl">
                            {track.title}
                          </h3>
                        </div>
                        <Link
                          to="/upskill"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/12 text-ink/40 transition-all hover:border-lime hover:bg-lime hover:text-white"
                          aria-label={`Ask about the ${track.title} learning track`}
                        >
                          <ArrowUpRight size={17} />
                        </Link>
                      </div>
                      <p className="mt-3 max-w-xl text-[13.5px] leading-[1.72] text-ink/55">
                        {track.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {track.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-ink/10 bg-[#f6f6f3] px-3 py-1.5 text-[10px] font-semibold text-ink/55"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DataAnalysis() {
  return (
    <section
      id="data-analysis"
      data-glow
      className="scroll-mt-28 relative isolate overflow-hidden bg-[#0d1c2e] py-24 text-white lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(239,75,63,0.16),transparent_38%)]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="12" label="Data Analysts" />
          <div className="mt-6 flex flex-col gap-5 border-b border-white/10 pb-9 md:flex-row md:items-end md:justify-between">
            <h2 className="font-sans text-[clamp(2.3rem,4.4vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.05em]">
              Data <span className="accent-italic text-lime">Analysis</span>
            </h2>
            <p className="max-w-sm text-white/55">
              Building truly great products is both art and science. It&rsquo;s
              part intuition and part data.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {DATA_ANALYSIS.map((item, i) => (
            <Reveal key={item.label} delay={i * 90}>
              <article className="group relative h-full overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.045] p-8 transition-all duration-400 hover:-translate-y-1.5 hover:border-lime/35">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/10 blur-3xl" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-lime/85">
                    <LineChart size={12} />
                    {item.label}
                  </span>
                  <p className="mt-6 leading-relaxed text-white/55">{item.desc}</p>
                  <div className="mt-8 flex items-end gap-1.5">
                    {[38, 62, 48, 80, 66, 100].map((h, j) => (
                      <span
                        key={j}
                        className="flex-1 rounded-t-sm bg-lime/20 transition-all duration-500 group-hover:bg-lime"
                        style={{ height: `${h * 0.55}px` }}
                      />
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
