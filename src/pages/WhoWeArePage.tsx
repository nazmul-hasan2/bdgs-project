import PageHero from "../components/PageHero";
import { WhoWeAre } from "../components/About";

export default function WhoWeArePage() {
  return (
    <>
      <PageHero
        index="05"
        label="Who We Are"
        title={
          <>
            Innovating your <span className="accent-italic text-lime">digital growth</span>
          </>
        }
        lead="We provide transformative digital solutions that accelerate your business into the future."
        crumbs={[{ label: "Who We Are" }]}
      />
      <WhoWeAre />
    </>
  );
}
