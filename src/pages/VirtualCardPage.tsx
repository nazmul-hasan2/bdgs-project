import PageHero from "../components/PageHero";
import { VirtualCard } from "../components/Markets";

export default function VirtualCardPage() {
  return (
    <>
      <PageHero
        index="03b"
        label="Virtual Card Service"
        title={
          <>
            ভার্চুয়াল <span className="accent-italic text-lime">কার্ড</span> সার্ভিস
          </>
        }
        lead="Get a virtual card with your desired amount for secure online transactions — with flexibility from $50 to $5,000."
        crumbs={[{ label: "Virtual Card" }]}
      />
      <VirtualCard />
    </>
  );
}
