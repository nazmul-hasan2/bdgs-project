import PageHero from "../components/PageHero";
import {
  MissionSection,
  MissionQuote,
  OurStory,
  StoryIntro,
  TeamSection,
  WhoWeAre,
} from "../components/About";

export default function AboutUs() {
  return (
    <>
      <PageHero
        index="04"
        label="About Us"
        title={
          <>
            Our <span className="accent-italic text-lime">story</span>, our vision, our team
          </>
        }
        lead="On 24 December, 2024, we started our journey with some energetic people. Now the number has grown to an amazing team — and we hope to grow even more in the coming days."
        crumbs={[{ label: "About Us" }]}
      />
      <StoryIntro />
      <OurStory />
      <WhoWeAre />
      <MissionSection />
      <MissionQuote />
      <TeamSection />
    </>
  );
}
