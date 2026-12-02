import { useState, type FormEvent, type MouseEvent } from "react";
import {
  ArrowRight,
  Check,
  CreditCard,
  Globe2,
  Lock,
  LockKeyhole,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { MARKETS, VIRTUAL_CARD, WHATSAPP_URL } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

const FEATURE_ICONS: LucideIcon[] = [Zap, Lock, Globe2];

const steps = [
  {
    title: "Choose your products",
    text: "Tell us what you want and which marketplace you prefer.",
  },
  {
    title: "We confirm the details",
    text: "A BDGS specialist reviews your request and buying process.",
  },
  {
    title: "We handle the purchase",
    text: "Once confirmed, we help move your order forward.",
  },
];

export function InternationalMarket() {
  const [platform, setPlatform] = useState(MARKETS[0].name);
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Hello BDGS, I would like help buying a product.",
      `Marketplace: ${platform}`,
      details.trim() ? `Product details: ${details.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  return (
    <section
      id="international-market"
      data-glow
      className="relative isolate overflow-hidden bg-[#0d1c2e] py-24 text-white lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(239,75,63,0.18),transparent_38%),radial-gradient(circle_at_4%_88%,rgba(44,74,158,0.22),transparent_34%)]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10">
        <Reveal>
          <div>
            <Eyebrow index="02" label="International Market" />
            <h2 className="mt-6 font-sans text-[clamp(2.5rem,4.7vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.05em]">
              Global shopping.
              <br />
              <span className="text-lime">One trusted</span> buying partner.
            </h2>
            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
              You can buy products from:
            </p>
            <p className="mt-3 max-w-xl text-base leading-8 text-white/62 sm:text-lg">
              We provide a seamless shopping experience where you can purchase
              products from major platforms like Alibaba, AliExpress, and Amazon.
              Simply choose your desired items, and we&rsquo;ll handle the buying
              process for you.
            </p>

            {/* marketplace logos */}
            <div className="mt-9 flex flex-wrap gap-3">
              {MARKETS.map((item) => (
                <div
                  key={item.name}
                  className="flex h-[52px] min-w-[102px] items-center justify-center rounded-xl bg-white px-3 shadow-lg shadow-black/15 transition hover:-translate-y-1 sm:h-[58px] sm:min-w-[132px] sm:px-5"
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="max-h-7 max-w-[104px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* steps */}
            <div className="mt-12">
              {steps.map((step, index) => (
                <div key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                  {index < steps.length - 1 && (
                    <span className="absolute left-[17px] top-10 h-[calc(100%-28px)] w-px bg-white/12" />
                  )}
                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/18 bg-[#15263c] text-[11px] font-bold text-lime">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-base font-semibold">{step.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-6 text-white/45">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* purchase request form */}
        <Reveal delay={120}>
          <div className="relative">
            <div className="absolute -inset-5 -z-10 rotate-3 rounded-[32px] border border-white/8 bg-white/[0.03]" />
            <form
              onSubmit={handleSubmit}
              className="rounded-[26px] bg-white p-6 text-ink shadow-[0_32px_90px_rgba(0,0,0,0.34)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-lime">
                    Purchase request
                  </p>
                  <h3 className="mt-2 font-sans text-[22px] font-bold leading-tight tracking-[-0.035em]">
                    What would you like to buy?
                  </h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e6f7ee] text-[#16865b]">
                  💬
                </span>
              </div>

              <fieldset className="mt-7">
                <legend className="text-[13px] font-bold text-ink/75">
                  1. Select a marketplace
                </legend>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {MARKETS.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setPlatform(item.name);
                        setSent(false);
                      }}
                      className={`relative flex h-[70px] items-center justify-center rounded-xl border px-2 transition ${
                        platform === item.name
                          ? "border-lime bg-[#fff4f2] ring-2 ring-lime/15"
                          : "border-slate-200 bg-white hover:border-slate-400"
                      }`}
                      aria-pressed={platform === item.name}
                    >
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="max-h-6 max-w-[76px] object-contain"
                      />
                      {platform === item.name && (
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-lime text-white">
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6">
                <label
                  htmlFor="product-details"
                  className="text-[13px] font-bold text-ink/75"
                >
                  2. Add product details{" "}
                  <span className="font-normal text-ink/40">(optional)</span>
                </label>
                <textarea
                  id="product-details"
                  rows={4}
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    setSent(false);
                  }}
                  placeholder="Paste a product link or describe the item, quantity, and variation…"
                  className="field mt-3 resize-none"
                />
              </div>

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-lime px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(239,75,63,0.24)] transition hover:-translate-y-0.5 hover:bg-[#dc4034]"
              >
                Buy Now
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <p className="mt-4 text-center text-[11px] leading-5 text-ink/40" aria-live="polite">
                {sent
                  ? "Your request is ready in WhatsApp. Send the message to continue."
                  : "Continue to WhatsApp to confirm your request with our team."}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const presets = [50, 250, 1000, 5000];

export function VirtualCard() {
  const [amount, setAmount] = useState(500);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 11 });
  };

  return (
    <section
      id="virtual-card"
      className="relative isolate overflow-hidden bg-[#e9edf2] py-24 text-ink lg:py-32"
    >
      <div className="absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(circle_at_100%_18%,rgba(44,74,158,0.1),transparent_58%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* card visual */}
        <Reveal>
          <div
            className="relative mx-auto w-full max-w-[540px] [perspective:1200px]"
            onMouseMove={onMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="absolute -inset-8 rounded-full bg-[#b9c6da]/45 blur-[80px]" />

            <div
              className="float-y relative min-h-[250px] overflow-hidden rounded-[24px] bg-[#0f2033] p-5 text-white shadow-[0_34px_76px_rgba(15,32,51,0.34)] transition-transform duration-200 ease-out sm:aspect-[1.586/1] sm:min-h-0 sm:p-9"
              style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            >
              <div className="absolute -right-18 -top-22 h-72 w-72 rounded-full bg-lime/35 blur-[70px]" />
              <div className="absolute -bottom-26 -left-16 h-72 w-72 rounded-full bg-mint/30 blur-[75px]" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
                      <img src="/images/logo.png" alt="" className="h-full w-full object-contain" />
                    </span>
                    <div>
                      <p className="font-sans text-lg font-bold tracking-tight">BDGS</p>
                      <p className="text-[8px] font-semibold uppercase tracking-[0.22em] text-white/50">
                        Virtual Card
                      </p>
                    </div>
                  </div>
                  <Wifi size={24} className="rotate-90 text-white/60" />
                </div>

                <div className="mt-auto flex items-end justify-between gap-4">
                  <div>
                    <div className="mb-4 h-9 w-12 rounded-md bg-gradient-to-br from-[#f4d99a] to-[#b9934c] p-1">
                      <div className="h-full w-full rounded-[3px] border border-[#6f5528]/35 bg-[linear-gradient(90deg,transparent_45%,rgba(80,55,20,0.4)_45%,rgba(80,55,20,0.4)_55%,transparent_55%),linear-gradient(transparent_45%,rgba(80,55,20,0.4)_45%,rgba(80,55,20,0.4)_55%,transparent_55%)]" />
                    </div>
                    <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-white/45">
                      Selected amount
                    </p>
                    <p className="mt-1 font-sans text-[1.65rem] font-bold tracking-tight sm:text-[2.4rem]">
                      ${amount.toLocaleString()}
                    </p>
                  </div>
                  <CreditCard size={34} className="mb-1 text-white/40" />
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-white/55 sm:text-xs">
                    •••• &nbsp;•••• &nbsp;•••• &nbsp;VIRTUAL
                  </p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/55">
                    USD
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 right-0 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 shadow-[0_16px_45px_rgba(15,32,51,0.16)] sm:-bottom-6 sm:-right-6 sm:gap-3 sm:px-4 sm:py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6f7ee] text-[#16865b]">
                <LockKeyhole size={16} />
              </span>
              <div>
                <p className="text-[11px] font-bold text-ink">Secure by design</p>
                <p className="mt-0.5 text-[9px] text-ink/40">
                  Built for online convenience
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* copy + amount picker */}
        <Reveal delay={100}>
          <div>
            <Eyebrow index="03" label="Virtual Card Service" tone="ink" />
            <h2 className="mt-6 font-sans text-[clamp(2.4rem,4.4vw,4.1rem)] font-bold leading-[1.04] tracking-[-0.05em]">
              Virtual Card{" "}
              <span className="accent-italic text-lime">Service</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-ink/62 sm:text-lg">
              Get a virtual card with your desired amount for secure online
              transactions:
            </p>
            <p className="mt-4 rounded-2xl border border-ink/10 bg-white/75 px-5 py-4 text-[13px] leading-[1.85] text-ink/62">
              <span className="font-bold text-ink">Flexible Amounts</span>{" "}
              — Choose any amount starting from{" "}
              <span className="font-bold text-lime">$50</span> and Maximum{" "}
              <span className="font-bold text-lime">$5000</span> enjoy the
              flexibility of virtual cards.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {VIRTUAL_CARD.features.map((f, fi) => {
                const FIcon = FEATURE_ICONS[fi];
                return (
                <div key={f.title} className="flex flex-col gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2c4a9e] shadow-sm">
                    <FIcon size={18} strokeWidth={1.8} />
                  </span>
                  <h3 className="text-[13px] font-bold leading-snug text-ink">
                    {f.title}
                  </h3>
                  <p className="text-[11px] leading-[1.65] text-ink/50">{f.desc}</p>
                </div>
                );
              })}
            </div>

            {/* amount picker */}
            <div className="mt-9 rounded-[20px] border border-ink/10 bg-white/85 p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="card-amount"
                  className="text-[13px] font-bold text-ink/75"
                >
                  Choose your amount
                </label>
                <output
                  htmlFor="card-amount"
                  className="font-sans text-2xl font-bold tracking-tight text-ink"
                >
                  ${amount.toLocaleString()}
                </output>
              </div>
              <input
                id="card-amount"
                type="range"
                min="50"
                max="5000"
                step="50"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="amount-range mt-6 w-full"
                aria-label="Virtual card amount in US dollars"
              />
              <div className="mt-2 flex justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/35">
                <span>$50 min</span>
                <span>$5,000 max</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition ${
                      amount === p
                        ? "border-ink bg-ink text-white"
                        : "border-slate-200 bg-white text-ink/55 hover:border-ink/40"
                    }`}
                  >
                    ${p.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hello BDGS, I want to buy a virtual card with an amount of $${amount}. Please share the next steps.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-lime px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(239,75,63,0.22)] transition hover:-translate-y-0.5 hover:bg-[#dc4034]"
              >
                Buy Virtual Card
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <p className="max-w-[240px] text-[10px] leading-5 text-ink/40">
                Availability, requirements and final pricing are confirmed on
                WhatsApp.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
