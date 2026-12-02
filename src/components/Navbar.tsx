import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 transition-all duration-400 sm:gap-4 sm:px-4 sm:py-3 lg:px-5 ${
          scrolled
            ? "border-white/10 bg-[#0b1727]/88 shadow-2xl shadow-black/40 backdrop-blur-xl"
            : "border-white/10 bg-white/[0.07] backdrop-blur-md"
        }`}
      >
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white p-1 sm:h-9 sm:w-9">
            <img
              src="/images/logo.png"
              alt=""
              className="h-full w-full object-contain"
            />
          </span>
          <span className="min-w-0">
            <span className="block break-words text-[7.5px] font-bold uppercase leading-[1.32] tracking-[0.05em] text-white sm:text-[10px] sm:tracking-[0.11em] lg:text-[11px] lg:tracking-[0.13em]">
              Bangladesh Digital Growth Solutions
            </span>
            <span className="mt-[3px] block break-words text-[6px] font-medium uppercase leading-[1.32] tracking-[0.1em] text-white/52 sm:text-[8px] sm:tracking-[0.15em] lg:text-[8.5px] lg:tracking-[0.17em]">
              Unlocking your Business Potential
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                end={link.href === "/"}
                className={({ isActive }) =>
                  `relative block rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive ? "text-white" : "text-white/70 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-lime" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Link
            to="/contact-us"
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-lime px-2.5 py-2 text-[10px] font-semibold text-white shadow-[0_8px_22px_rgba(239,75,63,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#dc4034] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs lg:px-5 lg:text-sm"
          >
            Contact Us
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-0.5 w-4 rounded bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 rounded bg-current transition-all duration-300 ${
                  open ? "top-1.5 w-4 -rotate-45" : "top-3 w-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-3 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1727]/96 p-2 backdrop-blur-xl lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-white/8 px-4 py-3.5 text-[15px] font-semibold text-white/82 last:border-0 hover:text-lime"
            >
              {link.label}
              <span className="text-lime/70" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
          <Link
            to="/contact-us"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-lime px-5 py-3.5 text-center font-semibold text-white"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
