import { Link } from "react-router-dom";
import { Quote, Target } from "lucide-react";
import { LINKEDIN_URL, MISSION, OUR_STORY, TEAM } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

/* ---------- compact story band used on the home page ---------- */
export function StoryIntro() {
  return (
    <section id="about" className="scroll-mt-28 bg-bone pt-24 text-ink lg:pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <Eyebrow index="05" label="Who we are" tone="ink" />
            <h2 className="mt-5 font-sans text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Small team.
              <br />
              Big digital{" "}
              <span className="accent-italic text-lime">ambitions.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:pt-10">
            <p className="text-lg leading-8 text-ink/70">{OUR_STORY.paragraphs[0]}</p>
            <p className="mt-5 leading-7 text-ink/55">
              {OUR_STORY.paragraphs[1]}
            </p>
            <div className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-ink/55">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdeae7] text-lime">
                📅
              </span>
              Growing together since 24 December 2024
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- soft pink mission quote card ---------- */
export function MissionQuote() {
  return (
    <section id="mission" className="scroll-mt-28 bg-bone py-14 text-ink lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] bg-[#fdeae7] p-7 sm:p-10 lg:p-12">
            <Quote
              className="absolute -right-2 -top-6 text-lime/12"
              size={190}
              strokeWidth={1}
            />
            <div className="relative grid gap-7 md:grid-cols-[auto_1fr] md:gap-9">
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-lime text-white shadow-[0_12px_30px_rgba(239,75,63,0.22)]">
                <Target size={25} />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-lime">
                  Our mission statement
                </p>
                <p className="mt-4 max-w-5xl font-sans text-xl font-semibold leading-[1.5] tracking-[-0.02em] text-ink sm:text-2xl lg:text-[1.75rem]">
                  “{MISSION.lead}”
                </p>
                <p className="mt-6 text-sm font-semibold text-ink/55">
                  {OUR_STORY.quote.author}
                  <span className="ml-2 font-normal text-ink/40">
                    {OUR_STORY.quote.role}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- creative team — compact leadership panel ---------- */
export function TeamSection() {
  return (
    <section id="team" className="scroll-mt-28 bg-bone pb-24 text-ink lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-7 border-b border-ink/10 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow index="06" label="Leadership" tone="ink" />
              <h2 className="mt-5 font-sans text-[clamp(2.3rem,4.6vw,4.1rem)] font-bold leading-[1.05] tracking-[-0.052em]">
                The Creative Team
                <br />
                <span className="accent-italic text-mint">behind the door</span>
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-sm leading-7 text-ink/55">
                The people guiding our purpose, our partnerships and our pursuit
                of better digital outcomes.
              </p>
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-ink/12 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Growing together since 24 December 2024
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-[26px] border border-ink/10 bg-white shadow-[0_20px_55px_rgba(15,32,51,0.07)]">
            <div className="flex items-center gap-3.5 border-b border-ink/8 px-6 py-4 sm:px-8">
              <span className="h-2 w-2 rounded-full bg-lime" />
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-ink/55">
                BDGS Leadership
              </span>
              <span className="h-px flex-1 bg-ink/10" />
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-ink/32">
                Est. 24 Dec 2024
              </span>
            </div>

            <div className="grid divide-y divide-ink/8 md:grid-cols-2 md:divide-x md:divide-y-0">
              {TEAM.map((member, i) => (
                <div
                  key={member.name}
                  className="group flex flex-col gap-5 p-6 sm:flex-row sm:p-8"
                >
                  <div className="relative shrink-0 self-start">
                    <div className="relative h-[104px] w-[104px] overflow-hidden rounded-2xl border-2 border-lime/22 sm:h-28 sm:w-28">
                      <img
                        src={member.image}
                        alt={`${member.name}, ${member.role}`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.08]"
                        loading="lazy"
                      />
                    </div>
                    <span className="absolute -left-2 -top-2 flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-white bg-lime text-[10px] font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-lime">
                      {member.role}
                    </p>
                    <h3 className="mt-1.5 font-sans text-2xl font-bold leading-tight tracking-[-0.042em] sm:text-[1.72rem]">
                      {member.name}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] leading-[1.78] text-ink/55">
                      {member.bio}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 px-3.5 py-1.5 text-[11px] font-semibold text-ink/65 transition-all hover:border-ink hover:bg-ink hover:text-white"
                      >
                        LinkedIn
                        <span aria-hidden="true">↗</span>
                      </a>
                      <Link
                        to="/contact-us"
                        className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-[11px] font-semibold text-white transition-all hover:bg-[#dc4034]"
                      >
                        Contact
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-ink/8 bg-ink px-6 py-7 sm:px-8">
              <blockquote className="max-w-4xl text-[14.5px] leading-[1.78] text-white/72">
                “{OUR_STORY.quote.text}”
              </blockquote>
              <figcaption className="mt-4 flex flex-wrap items-center gap-3">
                <span className="h-px w-8 bg-lime" />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  {OUR_STORY.quote.author}
                </span>
                <span className="text-[11px] text-white/45">
                  {OUR_STORY.quote.role}
                </span>
              </figcaption>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- full story page block ---------- */
export function OurStory() {
  return (
    <section id="story" className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="04" label={OUR_STORY.title} tone="ink" />
          <h2 className="mt-5 font-sans text-[clamp(2.5rem,5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.05em]">
            Built on <span className="accent-italic text-lime">energy</span>,
            grown by results
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {OUR_STORY.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 90}>
                <p className="text-lg leading-[1.8] text-ink/70">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-[22px] border border-ink/10 bg-white p-7">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                  {OUR_STORY.goals.title}
                </h3>
                <p className="mt-4 leading-relaxed text-ink/65">
                  {OUR_STORY.goals.lead}
                </p>
                <ol className="mt-6 space-y-4">
                  {OUR_STORY.goals.items.map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-sm leading-6 text-ink/60">{item}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="rounded-[22px] bg-ink p-7 text-white">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-lime">
                  {OUR_STORY.vision.title}
                </h3>
                <p className="mt-4 font-sans text-xl font-semibold leading-[1.5]">
                  {OUR_STORY.vision.text}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- full mission page block ---------- */
export function MissionSection() {
  return (
    <section className="scroll-mt-28 bg-bone pb-24 text-ink lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="04b" label="Mission Statement" tone="ink" />
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <h2 className="font-sans text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.05em] lg:col-span-5">
              What drives <span className="accent-italic text-lime">us</span>
            </h2>
            <p className="text-lg leading-[1.8] text-ink/65 lg:col-span-7">
              {MISSION.lead}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MISSION.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <article className="group h-full rounded-[20px] border border-ink/10 bg-white p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-lime/35 hover:shadow-[0_20px_46px_rgba(15,32,51,0.09)]">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-ink/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-sans text-lg font-bold leading-snug tracking-[-0.025em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.72] text-ink/55">
                  {item.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- who we are page block ---------- */
export function WhoWeAre() {
  return (
    <section id="who-we-are" className="scroll-mt-28 bg-bone pb-24 text-ink lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] border border-ink/10 bg-white p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime/12 blur-[90px]" />
            <div className="relative grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/45">
                  Innovating your digital growth
                </p>
                <h2 className="mt-5 font-sans text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.04em]">
                  Who We Are
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/65">
                  We provide transformative digital solutions that accelerate your
                  business into the future.
                </p>
                <Link
                  to="/services"
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-lime"
                >
                  Explore Our Services
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </div>
              <div className="space-y-4 lg:col-span-7">
                {OUR_STORY.paragraphs.slice(0, 2).map((p, i) => (
                  <p
                    key={i}
                    className="border-l-2 border-lime pl-5 leading-[1.8] text-ink/70"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
