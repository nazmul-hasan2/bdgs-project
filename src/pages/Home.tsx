import Hero from "../components/Hero";
import { ServicesSection } from "../components/Services";
import { InternationalMarket, VirtualCard } from "../components/Markets";
import Benefits from "../components/Benefits";
import { TeamSection } from "../components/About";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";

/**
 * Home page — section order mirrors bdgs.netlify.app
 *   1. Hero            2. Our Services     3. International Market
 *   4. Virtual Card    5. Benefits         6. The Creative Team
 *   7. FAQ             8. Contact
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <InternationalMarket />
      <VirtualCard />
      <Benefits />
      <TeamSection />
      <FAQ />
      <Contact />
    </>
  );
}
