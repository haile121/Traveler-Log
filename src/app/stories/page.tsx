import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import { StoryFilter } from "@/components/interactions";

export const metadata: Metadata = {
  title: "Stories beyond the frame",
  description: "Travel stories, field notes, food and culture from the road.",
};

export default function StoriesPage() {
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow="Journal / Notes from the road"
          title={
            <>
              STORIES
              <br />
              BEYOND THE <em>frame.</em>
            </>
          }
          description="Dispatches on culture, unexpected kindness, and the everyday moments that become the ones you keep."
          image="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=2200&q=85"
          imageAlt="A Paris street in warm late afternoon light"
        />
        <section className="page-section page-section--white">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">
                  Small moments, long after
                </span>
                <h2>
                  NOTES TO
                  <br />
                  <em>take along.</em>
                </h2>
              </div>
              <p className="section-intro">
                Read slowly. Take the scenic route. Stay for the story.
              </p>
            </div>
            <StoryFilter />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
