import { ChevronDown, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { HERO, VIDEO_URL } from "../data/content";
import { Marquee, Reveal } from "./ui";

const highlights = [
  {
    number: "01",
    title: "Discover",
    text: "Find your next opportunity",
  },
  {
    number: "02",
    title: "Interact",
    text: "Build meaningful connections",
  },
  {
    number: "03",
    title: "Engage",
    text: "Turn potential into progress",
  },
];

function Squiggle() {
  return (
    <svg
      className="absolute -bottom-1 left-0 h-[10px] w-full text-lime"
      viewBox="0 0 300 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M3 11C58 3 122 15 182 7s86 4 115-3"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      data-glow
      className="relative isolate overflow-hidden bg-ink"
    >
      {/* background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#0b1727]/72" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,31,0.82)_0%,rgba(8,18,31,0.35)_45%,rgba(8,18,31,0.9)_100%)]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-0 pt-24 sm:px-6 sm:pt-32 lg:px-10 lg:pt-40">
        <div className="flex-1">
          {/* tagline badge */}
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 backdrop-blur-md">
              <Sparkles size={14} className="text-lime" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/85 sm:text-[11px]">
                {HERO.tagline}
              </span>
            </div>
          </Reveal>

          {/* section label */}
          <Reveal delay={80}>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75 sm:text-xs">
              <span className="h-px w-8 bg-lime" />
              Discover
              <span className="text-lime">–</span>
              Interact
              <span className="text-lime">–</span>
              Engage
            </p>
          </Reveal>

          {/* headline */}
          <Reveal delay={150}>
            <h1 className="mt-5 max-w-[22ch] font-sans text-[clamp(2.3rem,8.4vw,6.6rem)] font-bold leading-[1.02] tracking-[-0.042em] text-white sm:mt-6">
              Connecting{" "}
              <span className="relative inline-block text-lime">
                talent
                <Squiggle />
              </span>{" "}
              to opportunity through{" "}
              <span className="relative inline-block text-lime">
                skills
                <Squiggle />
              </span>
            </h1>
          </Reveal>

          {/* body */}
          <Reveal delay={230}>
            <p className="mt-8 max-w-2xl text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
              {HERO.body}
            </p>
          </Reveal>

          {/* actions */}
          <Reveal delay={310}>
            <div className="mt-8 flex flex-col items-stretch gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                to="/contact-us"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(239,75,63,0.32)] transition-all hover:-translate-y-1 hover:bg-[#dc4034] hover:shadow-[0_18px_44px_rgba(239,75,63,0.42)] sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
              >
                Free Consultation
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/22 transition-transform group-hover:translate-x-1 sm:h-7 sm:w-7">
                  →
                </span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/28 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-white/55 hover:bg-white/[0.13] sm:px-7 sm:py-4 sm:text-base"
              >
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>

        {/* highlight strip + scroll hint */}
        <Reveal delay={390}>
          <div className="mt-10 flex items-stretch gap-7 sm:mt-14">
          <dl className="flex-1 grid overflow-hidden rounded-t-3xl border border-b-0 border-white/12 bg-white/[0.07] backdrop-blur-md sm:grid-cols-3">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className={`flex items-center gap-3 px-4 py-5 sm:gap-4 sm:px-6 sm:py-6 ${
                  i > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""
                }`}
              >
                <span className="font-sans text-xs font-semibold text-lime">
                  {item.number}
                </span>
                <div>
                  <dt className="text-sm font-semibold text-white">
                    {item.title}
                  </dt>
                  <dd className="mt-1 text-xs text-white/55">{item.text}</dd>
                </div>
              </div>
            ))}
          </dl>

          {/* scroll hint */}
          <div className="hidden shrink-0 flex-col items-end justify-end pb-5 text-[9px] font-semibold uppercase tracking-[0.26em] text-white/45 xl:flex">
            <span>Scroll to explore</span>
            <ChevronDown size={15} className="mt-2 animate-bounce text-lime" />
          </div>
          </div>
        </Reveal>
      </div>

      {/* lime ticker strip */}
      <div className="relative z-10 border-y border-white/10 bg-lime py-3">
        <Marquee
          className="text-[11px] font-bold uppercase tracking-[0.26em] text-white"
          separator="✦"
          items={[
            "Website Design",
            "SEO Optimization",
            "Social Media Marketing",
            "Artificial Public Response",
            "International Market",
            "Virtual Card",
          ]}
        />
      </div>
    </section>
  );
}
