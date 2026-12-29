import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import { PortfolioGallery } from "@/components/interactions";

export const metadata: Metadata = {
  title: "The visual journal",
  description:
    "A photographic collection of travel moments, places and landscapes.",
};

export default function PortfolioPage() {
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow="Visual journal / 2026"
          title={
            <>
              COLLECTING
              <br />
              <em>light & place.</em>
            </>
          }
          description="A photographic collection from Janny’s own travel archive. Tap any frame to step inside."
          image="/images/janny/lisbon-viewpoint.jpg"
          imageAlt="Janny looking out over Lisbon from a hilltop viewpoint"
        />
        <section className="page-section page-section--warm">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">
                  A moving stillness
                </span>
                <h2>
                  THE IN-BETWEEN
                  <br />
                  <em>is the story.</em>
                </h2>
              </div>
              <p className="section-intro">
                Real moments from the road, city visits and places that asked
                for another look.
              </p>
            </div>
            <PortfolioGallery />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
