import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import { DestinationFilter } from "@/components/interactions";

export const metadata: Metadata = {
  title: "Explore the destinations",
  description:
    "Field guides to places, people and experiences from Janny's travel journal.",
};

export default function DestinationsPage() {
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow="The field guide / 01—04"
          title={
            <>
              A WORLD
              <br />
              OF <em>elsewhere.</em>
            </>
          }
          description="A few places to begin. Pick a pin, follow a feeling, and see where the road takes you."
          image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=85"
          imageAlt="A mountain lake and open sky"
        />
        <section className="page-section page-section--white">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">
                  Places, one story at a time
                </span>
                <h2>
                  THE WORLD IS
                  <br />
                  <em>wide open.</em>
                </h2>
              </div>
              <p className="section-intro">
                Each guide is a starting point, not a checklist. Leave a little
                room for the unexpected.
              </p>
            </div>
            <DestinationFilter />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
