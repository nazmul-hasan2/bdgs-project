import PageHero from "../components/PageHero";
import { DataAnalysis } from "../components/Upskill";

export default function DataAnalysisPage() {
  return (
    <>
      <PageHero
        index="12"
        label="Data Analysts"
        title={
          <>
            Data <span className="accent-italic text-lime">Analysis</span>
          </>
        }
        lead="Building truly great products is both art and science. It's part intuition and part data."
        crumbs={[{ label: "Data Analysts" }]}
      />
      <DataAnalysis />
    </>
  );
}
