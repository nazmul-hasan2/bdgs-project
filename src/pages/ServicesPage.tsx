import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import {
  DETAIL_KEYS,
  DETAIL_ROUTES,
  PremiumServices,
  ServicesSection,
} from "../components/Services";
import { Eyebrow, Reveal } from "../components/ui";
import { SERVICE_DETAILS } from "../data/content";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="01"
        label="Our Services"
        title={
          <>
            From strategy to screen:{" "}
            <span className="accent-italic text-lime">fueling</span> your digital
            evolution
          </>
        }
        lead="Since our establishment in 2024, BDGS has been the cornerstone of success for numerous international and local businesses. As your dedicated digital marketing agency in Bangladesh, we've seamlessly blended innovation and expertise."
        crumbs={[{ label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#dc4034]"
          >
            Contact Us
            <span
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          <Link
            to="/pricing"
            className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/50"
          >
            View Pricing
          </Link>
        </div>
      </PageHero>

      <ServicesSection showViewAll={false} />
      <PremiumServices />

      <section className="bg-bone pb-24 text-ink lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal>
            <Eyebrow index="01c" label="Individual Service Pages" tone="ink" />
            <h3 className="mt-5 max-w-2xl font-sans text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold leading-[1.14] tracking-[-0.04em]">
              Explore each service in{" "}
              <span className="accent-italic text-lime">detail</span>
            </h3>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {DETAIL_KEYS.map((key, i) => {
              const detail = SERVICE_DETAILS[key];
              return (
                <Reveal key={key} delay={i * 70}>
                  <Link
                    to={DETAIL_ROUTES[key]}
                    className="group flex h-full flex-col rounded-[20px] border border-ink/10 bg-white p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-lime/35 hover:shadow-[0_22px_50px_rgba(15,32,51,0.1)]"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.22em] text-ink/25">
                      0{i + 1}
                    </span>
                    <h4 className="mt-4 font-sans text-xl font-bold leading-tight tracking-[-0.025em]">
                      {detail.title}
                    </h4>
                    <p className="mt-3 flex-1 text-[13.5px] leading-[1.72] text-ink/55">
                      {detail.intro}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/60 transition-all group-hover:gap-3.5 group-hover:text-lime">
                      Read more
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
