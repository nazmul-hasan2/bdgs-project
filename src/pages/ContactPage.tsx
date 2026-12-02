import PageHero from "../components/PageHero";
import Contact from "../components/Contact";

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="16"
        label="Contact Us"
        title={
          <>
            Get in <span className="accent-italic text-lime">touch</span>
          </>
        }
        lead="We'd love to hear from you! Fill out the form, and we'll get back to you as soon as possible."
        crumbs={[{ label: "Contact Us" }]}
      />
      <Contact />
    </>
  );
}
