import PageHero from "../components/PageHero";
import Pricing from "../components/Pricing";

export default function PricingPage() {
  return (
    <>
      <PageHero
        index="10"
        label="Pricing"
        title={
          <>
            Clear plans, <span className="accent-italic text-lime">real</span> results
          </>
        }
        lead="Flexible pricing based on project scope — value that fits within your business budget."
        crumbs={[{ label: "Pricing" }]}
      />
      <Pricing />
    </>
  );
}
