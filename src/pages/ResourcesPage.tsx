import PageHero from "../components/PageHero";
import { ResourceLibrary } from "../components/Pricing";

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        index="11"
        label="Resources"
        title={
          <>
            Resource <span className="accent-italic text-lime">Library</span>
          </>
        }
        lead="Explore top resources to enhance your knowledge and skills."
        crumbs={[{ label: "Resources" }]}
      />
      <ResourceLibrary />
    </>
  );
}
