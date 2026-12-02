import { Link } from "react-router-dom";
import { LINKEDIN_URL, OUR_STORY, TEAM } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

export default function Team() {
  return (
    <section
      id="team"
      data-glow
      className="scroll-mt-28 relative isolate overflow-hidden bg-ink py-24 lg:py-32"
    >
      <div className="grain absolute inset-0" />
      <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-mint/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="13" label="The Creative Team" />
          <div className="mt-6 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-display text-5xl leading-[0.95] text-bone sm:text-6xl lg:text-7xl">
              The people behind <span className="accent-italic text-lime">BDGS</span>
            </h2>
            <p className="max-w-sm text-bone/60">
              যারা পথচলা শুরু করেছেন, কৌশল ঠিক করেছেন এবং প্রতিদিন নেতৃত্ব দিচ্ছেন।
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 130}>
              <article className="group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 transition-all duration-500 hover:-translate-y-1.5 hover:border-lime/40">
                <div
                  className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${member.gradient} opacity-20 blur-2xl transition-all duration-700 group-hover:opacity-40`}
                />

                <div className="relative flex flex-wrap items-center gap-7 p-7 sm:p-8">
                  <div className="relative">
                    <div
                      className={`flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${member.gradient} font-display text-4xl text-ink transition-transform duration-700 group-hover:scale-105`}
                    >
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={`${member.name}, ${member.role}`}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                      ) : (
                        member.initials
                      )}
                    </div>
                    <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-ink-2 bg-lime text-xs text-ink">
                      ★
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-3xl leading-tight text-bone sm:text-4xl">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-lime">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="relative border-t border-white/10 px-7 py-6 leading-relaxed text-bone/60 sm:px-8">
                  {member.bio}
                </p>

                <div className="relative flex flex-wrap gap-3 px-7 pb-7 sm:px-8">
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-bone/80 transition-all hover:border-lime hover:bg-lime hover:text-ink"
                  >
                  </a>
                    LinkedIn
                    <span aria-hidden="true">↗</span>
                  
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-bone/80 transition-all hover:border-lime/50 hover:text-lime"
                  >
                    যোগাযোগ করুন
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Founder quote */}
        <Reveal delay={160}>
          <figure className="relative mt-14 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-8 sm:p-12">
            <span className="absolute -left-2 -top-8 font-display text-[10rem] leading-none text-lime/10">
              &ldquo;
            </span>
            <blockquote className="relative max-w-4xl font-display text-2xl leading-[1.45] text-bone sm:text-3xl">
              {OUR_STORY.quote.text}
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-lime" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-bone/80">
                {OUR_STORY.quote.author}
              </span>
              <span className="text-xs text-bone/40">
                {OUR_STORY.quote.role}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
