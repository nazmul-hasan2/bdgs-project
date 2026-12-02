import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code,
  Compass,
  Megaphone,
  Radio,
  Search,
  type LucideIcon,
} from "lucide-react";
import { PREMIUM_SERVICES, SERVICES } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

export const DETAIL_KEYS = ["web", "seo", "social", "ai"] as const;
export type DetailKey = (typeof DETAIL_KEYS)[number];

export const DETAIL_ROUTES: Record<DetailKey, string> = {
  web: "/services/web-design-development",
  seo: "/services/seo",
  social: "/services/social-media-marketing",
  ai: "/services/artificial-public-response",
};

const TAGS: Record<DetailKey, string[]> = {
  web: ["UI/UX Design", "Development", "E-commerce"],
  seo: ["Technical SEO", "Content", "Analytics"],
  social: ["Strategy", "Content", "Engagement"],
  ai: ["AI Automation", "Response Systems", "Integration"],
};

const SERVICE_ICONS: LucideIcon[] = [Code, Search, Megaphone, Bot];
const PREMIUM_ICONS: LucideIcon[] = [Code, Search, Megaphone, Bot, Radio, Compass];

function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#fdeae7] text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-white">
      <Icon
        size={23}
        strokeWidth={1.7}
        className="transition-transform duration-500 group-hover:scale-[1.1]"
      />
    </span>
  );
}

export function ServicesSection({
  showHeader = true,
  showViewAll = true,
}: {
  showHeader?: boolean;
  showViewAll?: boolean;
}) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-bone py-24 text-ink lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        {showHeader && (
          <Reveal>
            <div className="flex flex-col gap-7 border-b border-ink/10 pb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <Eyebrow index="01" label="What we do" tone="ink" />
                <h2 className="mt-5 font-sans text-[clamp(2.5rem,5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.045em]">
                  Our <span className="accent-italic text-lime">Services:</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-ink/60 sm:text-lg">
                  Focused on results we seek to raise the level of our customers.
                </p>
              </div>

              {showViewAll && (
                <Link
                  to="/services"
                  className="group inline-flex w-fit items-center gap-3 rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-white"
                >
                  View All
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              )}
            </div>
          </Reveal>
        )}

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, i) => {
            const key = DETAIL_KEYS[i];
            return (
              <Reveal key={service.title} delay={i * 90}>
                <article className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white p-7 transition-all duration-400 hover:-translate-y-2 hover:border-lime/35 hover:shadow-[0_26px_55px_rgba(15,32,51,0.11)]">
                  <div className="flex items-start justify-between">
                    <CardIcon icon={SERVICE_ICONS[i]} />
                    <span className="font-sans text-[11px] font-semibold tracking-[0.16em] text-ink/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-7 font-sans text-[21px] font-bold leading-[1.22] tracking-[-0.025em] text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3.5 text-[14px] leading-[1.72] text-ink/55">
                    {service.en}
                  </p>

                  <div className="mt-auto pt-8">
                    <div className="mb-6 flex flex-wrap gap-2">
                      {TAGS[key].slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#f2f2ef] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={DETAIL_ROUTES[key]}
                      className="inline-flex items-center gap-2 text-[13px] font-bold text-ink/75 transition-colors hover:text-lime"
                    >
                      Learn more
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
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

export function PremiumServices() {
  return (
    <section className="relative overflow-hidden bg-bone pb-24 text-ink lg:pb-32">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="border-t border-ink/10 pt-16">
            <Eyebrow index="01b" label="Our Premium Services" tone="ink" />
            <h3 className="mt-5 max-w-3xl font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.04em]">
              Tailored solutions to elevate your business to new heights.
            </h3>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[22px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {PREMIUM_SERVICES.map((s, i) => {
            const PIcon = PREMIUM_ICONS[i];
            return (
            <Reveal key={s.title} delay={i * 60} className="bg-bone">
              <div className="group h-full bg-white p-7 transition-colors hover:bg-ink">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fdeae7] text-lime transition-colors group-hover:bg-lime group-hover:text-white">
                    <PIcon size={20} strokeWidth={1.7} />
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-ink/22 transition-colors group-hover:text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="mt-6 font-sans text-lg font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-white">
                  {s.title}
                </h4>
                <p className="mt-3 text-[13.5px] leading-[1.7] text-ink/55 transition-colors group-hover:text-white/55">
                  {s.desc}
                </p>
                <Link
                  to="/contact-us"
                  className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/60 transition-all hover:gap-3.5 hover:text-lime group-hover:text-lime"
                >
                  Learn More
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
