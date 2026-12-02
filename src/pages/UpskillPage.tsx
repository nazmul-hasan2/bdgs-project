import PageHero from "../components/PageHero";
import Upskill from "../components/Upskill";

export default function UpskillPage() {
  return (
    <>
      <PageHero
        index="14"
        label="Upskill"
        title={
          <>
            Skills today. <span className="accent-italic text-lime">Opportunities</span> tomorrow.
          </>
        }
        lead="Skills are the bridge between potential and opportunity. We foster practical learning that helps people become market-ready and helps businesses grow with confidence."
        crumbs={[{ label: "Upskill" }]}
      />
      <Upskill />
    </>
  );
}
