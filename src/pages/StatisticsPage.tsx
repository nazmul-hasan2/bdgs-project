import PageHero from "../components/PageHero";
import { Eyebrow, Reveal } from "../components/ui";
import { STATISTICS } from "../data/content";

export default function StatisticsPage() {
  return (
    <>
      <PageHero
        index="08"
        label="Statistics"
        title={
          <>
            Numbers that <span className="accent-italic text-lime">speak</span>
          </>
        }
        lead="A snapshot of the work we have delivered and the partnerships we have built."
        crumbs={[{ label: "Statistics" }]}
      />

      <section className="bg-bone py-24 text-ink lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal>
            <Eyebrow index="08b" label="Bangladesh Digital Growth Solutions" tone="ink" />
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {STATISTICS.map((s, i) => (
              <Reveal key={s.label} delay={i * 60} className="bg-bone">
                <div className="group h-full bg-white/70 p-8 transition-colors hover:bg-ink hover:text-bone">
                  <p className="font-display text-6xl leading-none tracking-[-0.04em] transition-colors group-hover:text-lime">
                    {s.value}
                  </p>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em]">
                    {s.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/55 transition-colors group-hover:text-bone/55">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
