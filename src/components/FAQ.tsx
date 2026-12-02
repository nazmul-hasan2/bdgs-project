import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { FAQS, WHATSAPP_URL } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

const categories = [
  "Services",
  "Getting started",
  "Our approach",
  "Industries",
  "Pricing",
  "Support",
  "SEO",
  "Cloud services",
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow index="10" label="FAQ" tone="ink" />
            <h2 className="mt-5 font-sans text-[clamp(2.5rem,5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Questions,
              <br /> meet{" "}
              <span className="accent-italic text-lime">answers.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-ink/55">
              Everything you need to know about working with BDGS. Can&rsquo;t
              find your answer? We&rsquo;re only a message away.
            </p>

            <div className="mt-9 rounded-[22px] bg-[#0f2033] p-6 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#7de2b8]">
                <MessageCircle size={20} />
              </span>
              <h3 className="mt-5 font-sans text-lg font-bold tracking-[-0.02em]">
                Still have a question?
              </h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-white/50">
                Tell us what you&rsquo;re working on. We&rsquo;ll help you find
                the next step.
              </p>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "Hello BDGS, I have a question about your services.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-white"
              >
                Ask us on WhatsApp
                <span
                  className="text-lime transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            </div>

            <Link
              to="/contact-us"
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-white"
            >
              Contact the team
              <span
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <div>
          {FAQS.map((faq, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={faq.q} delay={index * 55}>
                <article
                  className={`mb-3 overflow-hidden rounded-[18px] border transition-colors duration-300 ${
                    isOpen
                      ? "border-ink/12 bg-white shadow-[0_16px_38px_rgba(15,32,51,0.07)]"
                      : "border-ink/8 bg-white/62 hover:bg-white"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span
                        className={`hidden w-7 shrink-0 text-[10px] font-semibold tracking-[0.18em] transition-colors sm:block ${
                          isOpen ? "text-lime" : "text-ink/25"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1">
                        <span className="mb-1.5 block text-[8px] font-bold uppercase tracking-[0.22em] text-ink/35">
                          {categories[index]}
                        </span>
                        <span className="block font-sans text-[15px] font-bold leading-snug tracking-[-0.022em] text-ink sm:text-[17px]">
                          {faq.q}
                        </span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-lime bg-lime text-white"
                            : "border-ink/12 text-ink/45"
                        }`}
                      >
                        <ChevronDown size={15} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    className="grid transition-[grid-template-rows] duration-400 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 pr-14 text-[13.5px] leading-[1.8] text-ink/58 sm:px-6 sm:pl-[68px]">
                        {faq.a}
                      </p>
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
