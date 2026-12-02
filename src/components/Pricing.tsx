import { Link } from "react-router-dom";
import { ACTION_PRICING, PRICING, RESOURCES } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

type Plan = { name: string; desc: string; price: string; badge: string };

function PlanCard({ plan, dark = false }: { plan: Plan; dark?: boolean }) {
  return (
    <article
      className={`group relative flex h-full flex-col rounded-[22px] border p-6 transition-all duration-400 hover:-translate-y-1 ${
        dark
          ? "border-white/10 bg-ink-2 hover:border-lime/40"
          : "border-ink/10 bg-white/70 hover:border-ink/30"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-6 rounded-full bg-lime px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
          {plan.badge}
        </span>
      )}
      <h4
        className={`font-display text-xl leading-tight ${
          dark ? "text-bone" : "text-ink"
        }`}
      >
        {plan.name}
      </h4>
      <p
        className={`mt-2 text-sm leading-6 ${
          dark ? "text-bone/55" : "text-ink/55"
        }`}
      >
        {plan.desc}
      </p>
      {plan.price && (
        <p
          className={`mt-6 font-mono text-sm tracking-tight ${
            dark ? "text-lime" : "text-ink"
          }`}
        >
          {plan.price}
        </p>
      )}
      <Link
        to="/contact-us"
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all hover:gap-3.5"
      >
        Choose Plan
      </Link>
    </article>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="10" label="Pricing" tone="ink" />
          <div className="mt-6 flex flex-col gap-5 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-5xl leading-[0.95] sm:text-6xl">
              Clear plans, <span className="accent-italic text-lime">real</span> results
            </h2>
            <p className="max-w-sm text-ink/60">
              Flexible pricing based on project scope — value that fits your
              business budget.
            </p>
          </div>
        </Reveal>

        {/* Website boost plans */}
        <div className="mt-12">
          <Reveal>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/45">
              {PRICING.website.note}
            </h3>
            <h4 className="mt-2 font-display text-3xl">{PRICING.website.title}</h4>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {PRICING.website.plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 80}>
                <PlanCard plan={plan} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* SEO plans */}
        <div className="mt-14">
          <Reveal>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/45">
              {PRICING.seo.note}
            </h3>
            <h4 className="mt-2 font-display text-3xl">{PRICING.seo.title}</h4>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PRICING.seo.plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 80}>
                <PlanCard plan={plan} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Social + SEO boost matrices */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/45">
                {PRICING.social.note}
              </h3>
              <h4 className="mt-2 font-display text-3xl">
                {PRICING.social.title}
              </h4>
              <div className="mt-6 space-y-2">
                {PRICING.social.plans.map((plan) => (
                  <div
                    key={plan.name + plan.desc}
                    className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-white/60 px-5 py-3.5 transition-colors hover:border-ink/30"
                  >
                    <span className="text-sm font-semibold">{plan.name}</span>
                    <span className="text-xs text-ink/50">{plan.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/45">
                {PRICING.seoBoost.note}
              </h3>
              <h4 className="mt-2 font-display text-3xl">
                {PRICING.seoBoost.title}
              </h4>
              <div className="mt-6 space-y-2">
                {PRICING.seoBoost.plans.map((plan) => (
                  <div
                    key={plan.name + plan.desc}
                    className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-white/60 px-5 py-3.5 transition-colors hover:border-ink/30"
                  >
                    <span className="text-sm font-semibold">{plan.name}</span>
                    <span className="text-xs text-ink/50">{plan.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* AI action pricing */}
        <div
          id="action-pricing"
          className="relative mt-16 overflow-hidden rounded-[30px] bg-ink p-7 text-bone sm:p-10 lg:p-12"
        >
          <div className="grain absolute inset-0" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/10 blur-[80px]" />
          <div className="relative">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lime/70">
                Artificial Public Response
              </p>
              <h3 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                Action Pricing
              </h3>
              <p className="mt-3 max-w-xl text-bone/55">
                Per 1,000 actions — pick the platform and the action you need.
              </p>
            </Reveal>

            <div className="mt-10 space-y-10">
              {ACTION_PRICING.map((group, gi) => (
                <Reveal key={group.platform} delay={gi * 90}>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime font-display text-sm font-bold text-ink">
                        {group.icon}
                      </span>
                      <h4 className="font-display text-2xl">{group.platform}</h4>
                    </div>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      {group.actions.map((a) => (
                        <div
                          key={a.name}
                          className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-400 hover:border-lime/40 hover:bg-lime/[0.06]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h5 className="text-sm font-semibold">{a.name}</h5>
                            <span className="shrink-0 rounded-full bg-lime/15 px-2.5 py-1 font-mono text-[10px] font-bold text-lime">
                              {a.price}
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-5 text-bone/45">
                            {a.desc}
                          </p>
                          <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-bone/30">
                            Price per 1,000
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResourceLibrary() {
  return (
    <section id="resources" className="scroll-mt-28 bg-bone pb-24 text-ink lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow index="11" label="Resource Library" tone="ink" />
          <div className="mt-6 flex flex-col gap-5 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-5xl leading-[0.95] sm:text-6xl">
              Resource <span className="accent-italic text-lime">Library</span>
            </h2>
            <p className="max-w-sm text-ink/60">
              Explore top resources to enhance your knowledge and skills.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCES.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[22px] border border-ink/10 bg-white/70 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-bone"
              >
              </a>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-xl text-lime transition-transform duration-500 group-hover:rotate-12">
                  {r.icon}
                </span>
                <h3 className="font-display mt-6 text-xl leading-tight">{r.name}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-ink/55 transition-colors group-hover:text-bone/55">
                  {r.desc}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                  {r.cta}
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
              
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
