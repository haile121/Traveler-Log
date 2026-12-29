import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import { recommendations } from "@/lib/content";

export const metadata: Metadata = {
  title: "The considered travel edit",
  description:
    "A considered collection of travel and photography essentials from Janny's journal.",
};

export default function RecommendationsPage() {
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow="The considered edit / No. 01"
          title={
            <>
              THINGS THAT
              <br />
              MAKE THE <em>journey.</em>
            </>
          }
          description="Useful companions for the road, gathered into one evolving list. No perfect kit required."
          image="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=2200&q=85"
          imageAlt="A forest path in soft morning light"
        />
        <section className="page-section page-section--white">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">
                  A few things I reach for
                </span>
                <h2>
                  PACK LIGHT.
                  <br />
                  <em>Go further.</em>
                </h2>
              </div>
              <p className="section-intro">
                A practical edit of travel essentials, filmmaking tools and
                small comforts.
              </p>
            </div>
            <div className="recommendation-page-grid">
              {recommendations.map((item) => (
                <article className="recommendation-page-card" key={item.title}>
                  <div className="recommendation-page-image">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 88vw, 30vw"
                    />
                  </div>
                  <span className="eyebrow">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    href="https://example.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Sample external link <ArrowUpRight size={14} />
                  </a>
                </article>
              ))}
            </div>
            <p className="recommendation-disclaimer">
              These are illustrative sample recommendations, not paid
              endorsements. No affiliate relationship or external product link
              is represented.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
