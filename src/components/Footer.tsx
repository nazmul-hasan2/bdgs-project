import { Link } from "react-router-dom";
import {
  ADDRESS,
  EMAIL,
  FOOTER_COLUMNS,
  LINKEDIN_URL,
  PHONE,
  WHATSAPP_URL,
} from "../data/content";
import { Marquee } from "./ui";

function LinkedInMark({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  const isTel = href.startsWith("tel:");
  const shared =
    "group inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white";
  const arrow = (
    <span
      className="text-lime opacity-0 transition-opacity group-hover:opacity-100"
      aria-hidden="true"
    >
      ↗
    </span>
  );

  if (external || isTel) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={shared}
      >
        {label}
        {arrow}
      </a>
    );
  }

  return (
    <Link to={href} className={shared}>
      {label}
      {arrow}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer
      data-glow
      className="relative isolate overflow-hidden border-t border-white/10 bg-ink"
    >
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* brand column */}
          <div className="lg:col-span-3">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src="/images/logo.png"
                  alt=""
                  className="h-full w-full object-contain"
                />
              </span>
              <span>
                <span className="block font-sans text-lg font-bold tracking-[0.22em] text-white">
                  BDGS
                </span>
                <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Bangladesh Digital Growth Solutions
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-xs leading-relaxed text-white/50">
              Unlocking your Business Potential — connecting talent to
              opportunity through skills, thoughtful technology and digital
              strategies built for growth.
            </p>

            <div className="mt-7 space-y-1.5 text-sm text-white/55">
              <p className="flex items-start gap-2.5">
                <span className="mt-0.5 text-lime">📍</span>
                <address className="not-italic">{ADDRESS}</address>
              </p>
              <a
                href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-lime"
              >
                <span className="text-lime">📞</span>
                {PHONE}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2.5 transition-colors hover:text-lime"
              >
                <span className="text-lime">✉️</span>
                {EMAIL}
              </a>
            </div>

            <div className="mt-7 flex gap-3">
              <a
                href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}
                aria-label={`Call BDGS at ${PHONE}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-white"
              >
                📞
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message BDGS on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all hover:-translate-y-0.5 hover:border-[#25d366] hover:bg-[#25d366] hover:text-white"
              >
                💬
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BDGS on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all hover:-translate-y-0.5 hover:border-mint hover:bg-mint hover:text-white"
              >
                <LinkedInMark />
              </a>
            </div>
          </div>

          {/* link columns */}
          <nav className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-white/85">
                  {col.title}
                </h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* ---------- image-2 wordmark band ---------- */}
      <div className="relative isolate overflow-hidden border-t border-white/10 bg-[#07090c] pb-0 pt-14">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="flex items-center justify-center py-10 sm:py-16 lg:py-24">
            <p
              className="text-outline select-none whitespace-nowrap font-sans text-[23vw] font-bold leading-[0.82] tracking-[-0.035em] lg:text-[19rem]"
              aria-hidden="true"
            >
              BDGS
            </p>
            <span className="sr-only">BDGS</span>
          </div>
          <div className="border-t border-white/10" />
        </div>

        <div className="marquee-paused fade-mask overflow-hidden py-4">
          <Marquee
            items={[
              "Creativity",
              "Discover",
              "Interact",
              "Engage",
              "Skill to Opportunity",
            ]}
            reverse
            slow
            separator="✦"
            className="text-[10px] font-semibold uppercase tracking-[0.34em] text-white/55 sm:text-[11px]"
          />
        </div>
      </div>

      {/* ---------- legal bar ---------- */}
      <div className="relative border-t border-white/10 bg-[#07090c]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-5 py-7 text-xs text-white/35 sm:flex-row lg:px-10">
          <p>
            Copyright © {new Date().getFullYear()}{" "}
            <span className="text-white/55">
              Bangladesh Digital Growth Solutions.
            </span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              to="/admin"
              className="text-white/35 transition-colors hover:text-lime"
            >
              Admin
            </Link>
            <p className="hidden md:block">
              Unlocking your Business Potential
            </p>
            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="group inline-flex items-center gap-2 font-semibold text-white/50 transition-colors hover:text-white"
            >
              Back to top
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-white">
                ↑
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
