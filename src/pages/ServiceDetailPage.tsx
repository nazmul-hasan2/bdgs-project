import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Eyebrow, Reveal } from "../components/ui";
import { SERVICE_DETAILS } from "../data/content";

const KEY_MAP: Record<string, "web" | "seo" | "social" | "ai"> = {
  "web-design-development": "web",
  seo: "seo",
  "social-media-marketing": "social",
  "artificial-public-response": "ai",
};

const SUB_LINKS = [
  { label: "Web Design & Development", to: "/services/web-design-development" },
  { label: "SEO Optimization", to: "/services/seo" },
  { label: "Social Media Marketing", to: "/services/social-media-marketing" },
  { label: "Artificial Public Response", to: "/services/artificial-public-response" },
];

export default function ServiceDetailPage() {
  const { slug = "web-design-development" } = useParams();
  const key = KEY_MAP[slug] ?? "web";
  const detail = SERVICE_DETAILS[key];

  return (
    <>
      <PageHero
        index="01"
        label="BDGS Service"
        title={detail.title}
        lead={detail.intro}
        crumbs={[{ label: "Services", to: "/services" }, { label: detail.title }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-all hover:-translate-y-0.5"
          >
            {detail.cta}
            <span
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          {detail.cta2 && (
            <Link
              to="/project-management"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-bone transition-all hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
            >
              {detail.cta2}
            </Link>
          )}
        </div>
      </PageHero>

      <section className="bg-bone py-24 text-ink lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal>
            <Eyebrow index="01d" label={detail.subTitle} tone="ink" />
            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
              {detail.subBody}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {detail.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <article className="group h-full rounded-[22px] border border-ink/10 bg-white/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink/25 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-bold text-lime">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-ink/60">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {detail.projects && (
            <Reveal>
              <div className="mt-16">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/40">
                  Projects that you build with us
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {detail.projects.map((p) => (
                    <div
                      key={p}
                      className="group flex h-28 items-center justify-center rounded-2xl border border-ink/10 bg-gradient-to-br from-ink/5 to-lime/30 px-5 text-center font-display text-lg transition-transform hover:-translate-y-1"
                    >
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {detail.portfolio && (
            <Reveal>
              <div className="relative mt-16 overflow-hidden rounded-[26px] bg-ink p-8 text-bone sm:p-12">
                <div className="grain absolute inset-0" />
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/15 blur-[80px]" />
                <div className="relative">
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lime/70">
                    Portfolio
                  </p>
                  <h3 className="font-display mt-3 text-4xl">{detail.portfolio}</h3>
                  <p className="mt-3 max-w-xl text-bone/55">
                    Search rankings, traffic growth and engagement — measured and
                    reported so you always know what is working.
                  </p>
                </div>
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="mt-16 border-t border-ink/10 pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/40">
                Other services
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {SUB_LINKS.filter((l) => l.to !== `/services/${slug}`).map(
                  (l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white/70 px-5 py-4 text-sm font-semibold transition-all hover:border-ink/30 hover:bg-ink hover:text-bone"
                    >
                      {l.label}
                      <span
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  ),
                )}
              </div>
              <Link
                to="/pricing"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-ink/60 transition-all hover:gap-4 hover:text-ink"
              >
                View plans & pricing
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
