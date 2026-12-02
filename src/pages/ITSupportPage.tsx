import { Link } from "react-router-dom";
import {
  Globe2,
  Puzzle,
  ShieldCheck,
  TrendingUp,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import PageHero from "../components/PageHero";
import { Eyebrow, Reveal } from "../components/ui";
import { IT_SUPPORT } from "../data/content";

const IT_ICONS: LucideIcon[] = [
  Wrench,
  ShieldCheck,
  Globe2,
  Zap,
  Puzzle,
  TrendingUp,
];

export default function ITSupportPage() {
  return (
    <>
      <PageHero
        index="15"
        label="IT Support"
        title={
          <>
            Technical support that <span className="accent-italic text-lime">never sleeps</span>
          </>
        }
        lead={IT_SUPPORT.lead}
        crumbs={[{ label: "IT Support" }]}
      >
        <Link
          to="/contact-us"
          className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-all hover:-translate-y-0.5"
        >
          Request Support
          <span
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
      </PageHero>

      <section className="bg-bone py-24 text-ink lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <h2 className="font-display text-4xl leading-tight sm:text-5xl lg:col-span-5">
                A dependable technical <span className="accent-italic text-lime">backbone</span>
              </h2>
              <p className="text-lg leading-[1.75] text-ink/65 lg:col-span-7">
                {IT_SUPPORT.intro}
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IT_SUPPORT.services.map((s, i) => {
              const SIcon = IT_ICONS[i];
              return (
              <Reveal key={s.title} delay={i * 60}>
                <article className="group h-full rounded-[22px] border border-ink/10 bg-white/70 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-bone">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-12 group-hover:bg-lime group-hover:text-ink">
                    <SIcon size={21} strokeWidth={1.7} />
                  </span>
                  <h3 className="font-display mt-6 text-xl leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink/60 transition-colors group-hover:text-bone/60">
                    {s.desc}
                  </p>
                </article>
              </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="mt-16">
              <Eyebrow index="15b" label="Support Plans" tone="ink" />
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {IT_SUPPORT.plans.map((plan, i) => (
                  <article
                    key={plan.name}
                    className={`relative flex h-full flex-col rounded-[22px] border p-6 transition-all duration-400 hover:-translate-y-1 ${
                      i === 1
                        ? "border-ink bg-ink text-bone"
                        : "border-ink/10 bg-white/70"
                    }`}
                  >
                    {i === 1 && (
                      <span className="absolute -top-3 left-6 rounded-full bg-lime px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
                        Popular
                      </span>
                    )}
                    <h4
                      className={`font-display text-xl ${
                        i === 1 ? "text-bone" : "text-ink"
                      }`}
                    >
                      {plan.name}
                    </h4>
                    <p
                      className={`mt-2 text-sm leading-6 ${
                        i === 1 ? "text-bone/55" : "text-ink/55"
                      }`}
                    >
                      {plan.desc}
                    </p>
                    <p
                      className={`mt-6 font-mono text-sm ${
                        i === 1 ? "text-lime" : "text-ink"
                      }`}
                    >
                      {plan.price}
                    </p>
                    <Link
                      to="/contact-us"
                      className={`mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all hover:gap-3.5 ${
                        i === 1
                          ? "bg-lime text-ink"
                          : "border border-ink/20 text-ink hover:bg-ink hover:text-bone"
                      }`}
                    >
                      Choose Plan
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
