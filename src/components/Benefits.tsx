import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Bot,
  CircleDollarSign,
  Cloud,
  Headphones,
  HeartHandshake,
  Lightbulb,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow, Reveal } from "./ui";

type Benefit = { title: string; desc: string; icon: LucideIcon };

const BENEFITS: Benefit[] = [
  {
    title: "Extensive Expertise",
    desc: "Benefit from a diverse team of seasoned professionals well-versed in a wide array of digital marketing disciplines, ensuring comprehensive support for all your online needs.",
    icon: Award,
  },
  {
    title: "Proven Track Record",
    desc: "Our portfolio showcases successful projects and satisfied clients, demonstrating our ability to deliver measurable results.",
    icon: BadgeCheck,
  },
  {
    title: "Innovative Strategies",
    desc: "Stay ahead of the competition with cutting-edge approaches, leveraging AI, automation and creative visuals.",
    icon: Lightbulb,
  },
  {
    title: "Personalized Solutions",
    desc: "Every strategy is tailored to your business, audience and objectives, ensuring maximum impact.",
    icon: SlidersHorizontal,
  },
  {
    title: "Client-Centric Approach",
    desc: "Experience transparent communication, regular updates and ongoing support as we prioritize your success.",
    icon: HeartHandshake,
  },
  {
    title: "Data-Driven Insights",
    desc: "Leverage data to make informed decisions, enhancing strategy and driving growth through actionable insights.",
    icon: BarChart3,
  },
  {
    title: "Scalable Growth",
    desc: "Our strategies are built for long-term, scalable growth that adapts to your business's evolving needs.",
    icon: TrendingUp,
  },
  {
    title: "Advanced Automation",
    desc: "Automate key processes for maximum efficiency, ensuring consistent and timely performance across all channels.",
    icon: Bot,
  },
  {
    title: "Seamless Integration",
    desc: "Integrate your tools and systems to create a unified, streamlined experience for your team and customers.",
    icon: Workflow,
  },
  {
    title: "Continuous Optimization",
    desc: "Ongoing performance analysis and improvements ensure your campaigns are always optimized for the best results.",
    icon: RefreshCw,
  },
  {
    title: "Fast Results",
    desc: "Our team ensures efficient and effective strategies that bring rapid and long-lasting results to your business.",
    icon: Zap,
  },
  {
    title: "Expert Collaboration",
    desc: "We work alongside you, offering expert collaboration to achieve your business objectives with a personalized touch.",
    icon: Users,
  },
  {
    title: "Cloud Solutions",
    desc: "Our cloud-based solutions ensure secure, scalable and accessible data management for your growing business.",
    icon: Cloud,
  },
  {
    title: "Cost-Effective Solutions",
    desc: "Our solutions are designed to maximize value while minimizing costs, helping your business grow within budget.",
    icon: CircleDollarSign,
  },
  {
    title: "24/7 Support",
    desc: "Our team is available around the clock to assist you, ensuring you receive the support you need whenever you need it.",
    icon: Headphones,
  },
];

const numbers = [
  { value: "2024", label: "Our journey began", note: "Founded 24 December" },
  { value: "15", label: "Ways we add value", note: "One growth partner" },
  { value: "24/7", label: "Support availability", note: "Here when it matters" },
  {
    value: "360°",
    label: "Digital perspective",
    note: "Strategy to execution",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-28 bg-bone py-24 text-ink lg:py-32">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-ink/10 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow index="05b" label="Why BDGS" tone="ink" />
              <h2 className="mt-5 font-sans text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.05em]">
                Discover the Benefits
                <br className="hidden sm:block" /> with{" "}
                <span className="accent-italic text-lime">Us</span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-ink/55">
              More than a service provider — we bring together the thinking,
              tools and people to help your business move forward.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {BENEFITS.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={(i % 3) * 70}>
                <article className="group flex h-full gap-5 rounded-[20px] border border-ink/10 bg-white p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-lime/30 hover:shadow-[0_22px_48px_rgba(15,32,51,0.09)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef2fa] text-[#2c4a9e] transition-colors duration-300 group-hover:bg-lime group-hover:text-white">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-sans text-[15px] font-bold leading-snug tracking-[-0.02em] text-ink">
                        {benefit.title}
                      </h3>
                      <span className="pt-1 text-[9px] font-semibold tracking-[0.18em] text-ink/22">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.72] text-ink/55">
                      {benefit.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* numbers band */}
        <Reveal>
          <div className="relative mt-16 overflow-hidden rounded-[26px] bg-[#0f2033] text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_0%,rgba(239,75,63,0.2),transparent_34%),radial-gradient(circle_at_100%_100%,rgba(44,74,158,0.28),transparent_42%)]" />
            <div className="grain absolute inset-0" />

            <div className="relative grid lg:grid-cols-[0.85fr_1.65fr]">
              <div className="flex flex-col justify-between border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                <div>
                  <Eyebrow index="06b" label="BDGS by the numbers" />
                  <h3 className="mt-4 font-sans text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.04em]">
                    A partner invested in your progress.
                  </h3>
                </div>
                <Link
                  to="/contact-us"
                  className="group mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
                >
                  Start a conversation
                  <ArrowUpRight
                    size={17}
                    className="text-lime transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-2">
                {numbers.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`px-5 py-6 sm:p-9 lg:p-10 ${
                      i % 2 === 0 ? "border-r border-white/10" : ""
                    } ${i < 2 ? "border-b border-white/10" : ""}`}
                  >
                    <p className="font-sans text-[clamp(2.2rem,4vw,3.1rem)] font-bold leading-none tracking-[-0.055em] text-white">
                      {stat.value}
                    </p>
                    <p className="mt-3 text-[11.5px] font-semibold leading-snug text-white/85 sm:text-[13px]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[11px] text-white/42">{stat.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
