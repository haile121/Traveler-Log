import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import { PrintMediaKit } from "@/components/interactions";
import { creatorStats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Media kit & partnerships",
  description:
    "Creator-supplied audience figures and partnership information for Janny's travel creator platform.",
};

export default function MediaKitPage() {
  return (
    <>
      <main id="main" className="media-kit">
        <PageHero
          eyebrow="Partnerships / Media kit"
          title={
            <>
              LET’S MAKE
              <br />
              <em>good things.</em>
            </>
          }
          description="A thoughtful introduction to Janny’s travel storytelling and potential brand collaborations."
          image="/images/janny/lisbon-viewpoint.jpg"
          imageAlt="Janny looking out over Lisbon from a hilltop viewpoint"
        />
        <section className="page-section page-section--white">
          <div className="section-wrap">
            <div className="demo-stamp">
              Creator-supplied figures · verify before campaign use
            </div>
            <div className="section-heading" style={{ marginTop: 25 }}>
              <div>
                <span className="eyebrow eyebrow--blue">
                  A creator partnership overview
                </span>
                <h2>
                  GOOD STORIES
                  <br />
                  TRAVEL <em>farther.</em>
                </h2>
              </div>
              <p className="section-intro">
                Audience figures supplied by Janny. Confirm current platform
                analytics before formal campaign planning or publication.
              </p>
            </div>
            <div className="media-metrics">
              {creatorStats.map(({ value, label }) => (
                <div className="media-metric" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="media-content-grid">
              <div>
                <h3>The audience</h3>
                <p>
                  No verified demographic breakdown or monthly reach data has
                  been provided. Request current platform analytics for campaign
                  planning. Janny’s content focuses on travel, culture, food and
                  visual storytelling.
                </p>
                <ul>
                  <li>Primary interest: travel & destination discovery</li>
                  <li>Editorial focus: East Africa and beyond</li>
                  <li>Audience demographics: available on request</li>
                </ul>
              </div>
              <div>
                <h3>Ways to work together</h3>
                <p>
                  Partnership ideas can be shaped around a destination, a
                  thoughtful product or a shared point of view — always with
                  clear disclosure and a story-led approach.
                </p>
                <ul>
                  <li>Destination and tourism board stories</li>
                  <li>Hotel and resort features</li>
                  <li>Sponsored travel films and short-form video</li>
                  <li>Photography, usage rights and campaign packages</li>
                </ul>
              </div>
            </div>
            <div className="media-cta">
              <p>
                These figures were supplied by the creator and are not live
                platform data. No past partnerships have been verified for this
                page.
              </p>
              <PrintMediaKit />
            </div>
            <div className="media-cta">
              <p>
                Have a considered idea? Share a few details and the team can
                pick up the conversation.
              </p>
              <Link className="button button--blue" href="/contact">
                Start a conversation <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
