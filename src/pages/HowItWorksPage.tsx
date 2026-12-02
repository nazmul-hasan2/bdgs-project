import PageHero from "../components/PageHero";
import { Process, ProcessSteps } from "../components/Process";

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        index="07"
        label="How It Works"
        title={
          <>
            A seamless process for driving{" "}
            <span className="accent-italic text-lime">digital success</span>
          </>
        }
        lead="Precision and growth — five clear phases that take your business from where it is to where it could be."
        crumbs={[{ label: "How It Works" }]}
      />
      <ProcessSteps />
      <Process />
    </>
  );
}
