import PageHero from "../components/PageHero";
import { InternationalMarket, VirtualCard } from "../components/Markets";

export default function MarketsPage() {
  return (
    <>
      <PageHero
        index="03"
        label="International Market"
        title={
          <>
            Shop the <span className="accent-italic text-lime">world</span>, delivered to you
          </>
        }
        lead="We provide a seamless shopping experience where you can purchase products from major platforms like Alibaba, AliExpress, and Amazon. Simply choose your desired items, and we'll handle the buying process for you."
        crumbs={[{ label: "International Market" }]}
      />
      <InternationalMarket />
      <VirtualCard />
    </>
  );
}
