import PageHero from "../components/PageHero";
import { MissionSection } from "../components/About";

export default function MissionPage() {
  return (
    <>
      <PageHero
        index="06"
        label="Mission Statement"
        title={
          <>
            Our <span className="accent-italic text-lime">mission</span>
          </>
        }
        lead="At Bangladesh Digital Growth Solutions, we are committed to driving digital transformation and creating sustainable growth opportunities for businesses and individuals in Bangladesh."
        crumbs={[{ label: "Mission Statement" }]}
      />
      <MissionSection />
    </>
  );
}
