import PageHero from "../components/PageHero";
import { MissionQuote, TeamSection } from "../components/About";

export default function TeamPage() {
  return (
    <>
      <PageHero
        index="13"
        label="The Creative Team"
        title={
          <>
            The people behind <span className="accent-italic text-lime">BDGS</span>
          </>
        }
        lead="The founders guiding our purpose, our partnerships and our pursuit of better digital outcomes."
        crumbs={[{ label: "The Team" }]}
      />
      <MissionQuote />
      <TeamSection />
    </>
  );
}
