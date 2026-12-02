import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Spotlight } from "./ui";
import { WHATSAPP_URL } from "../data/content";

const TITLES: Record<string, string> = {
  "/": "BDGS — Unlocking your Business Potential",
  "/about-us": "About Us — BDGS",
  "/who-we-are": "Who We Are — BDGS",
  "/mission-statement": "Mission Statement — BDGS",
  "/the-team": "The Creative Team — BDGS",
  "/upskill": "Upskill — BDGS",
  "/services": "Our Services — BDGS",
  "/services/web-design-development": "Web Design & Development — BDGS",
  "/services/seo": "SEO Services — BDGS",
  "/services/social-media-marketing": "Social Media Marketing — BDGS",
  "/services/artificial-public-response": "Artificial Public Response — BDGS",
  "/it-support": "IT Support — BDGS",
  "/pricing": "Pricing — BDGS",
  "/statistics": "Statistics — BDGS",
  "/how-it-works": "How It Works — BDGS",
  "/project-management": "Project Management — BDGS",
  "/data-analysis": "Data Analysis — BDGS",
  "/international-market": "International Market — BDGS",
  "/virtual-card": "Virtual Card Service — BDGS",
  "/resources": "Resource Library — BDGS",
  "/contact-us": "Contact Us — BDGS",
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.title =
      TITLES[pathname] ?? "BDGS — Bangladesh Digital Growth Solutions";
  }, [pathname]);

  return (
    <div className="relative bg-ink font-sans text-bone">
      <Spotlight />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-5 z-50 flex items-center gap-3 rounded-full bg-lime px-5 py-3.5 font-semibold text-ink shadow-[0_18px_40px_-12px_rgba(214,255,63,0.65)] transition-all hover:-translate-y-1 sm:right-6"
      >
        <span className="text-lg" aria-hidden="true">
          💬
        </span>
        <span className="hidden text-sm sm:inline">WhatsApp</span>
      </a>

      <a
        href="#top"
        aria-label="Back to top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="fixed bottom-6 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-bone backdrop-blur transition-all hover:-translate-y-1 hover:border-lime hover:text-lime sm:left-6"
      >
        ↑
      </a>
    </div>
  );
}
