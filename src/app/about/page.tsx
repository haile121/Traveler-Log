import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  title: "About Janny",
  description:
    "Meet Janny, an Ethiopian travel creator sharing places, people and experiences through film and photography.",
};

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow="A little context / About Janny"
          title={
            <>
              THE PERSON
              <br />
              BEHIND THE <em>lens.</em>
            </>
          }
          description="An Ethiopian travel creator, always curious about the stories that make a place feel like itself."
          image="/images/janny/ornate-columns-portrait.jpg"
          imageAlt="Janny among ornate columns during a trip"
        />
        <section className="page-section page-section--white">
          <div className="section-wrap about-grid">
            <div className="about-portrait">
              <Image
                src="/images/janny/janny-portrait-city.jpg"
                alt="Janny seated among ornate city buildings"
                fill
                sizes="(max-width: 640px) 80vw, 42vw"
              />
              <span className="portrait-caption">A moment on the road</span>
            </div>
            <div className="about-copy">
              <span className="eyebrow eyebrow--blue">Hello, I’m Janny</span>
              <h2>
                THE JOURNEY
                <br />
                IS THE <em>point.</em>
              </h2>
              <p>
                I’m an Ethiopian travel creator who believes a place is more
                than its view. It is the welcome at the door, the rhythm of a
                morning, the meal that turns into an afternoon.
              </p>
              <p>
                Through travel films and photographs, I’m learning to look a
                little closer — and to share the people, places and experiences
                that make the world feel connected.
              </p>
              <Link className="text-link" href="/contact">
                Say hello <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
        <section className="page-section page-section--warm">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">A way of seeing</span>
                <h2>
                  GO SLOW.
                  <br />
                  LOOK <em>closer.</em>
                </h2>
              </div>
              <p className="section-intro">
                A travel philosophy in progress — built around curiosity,
                respect and the joy of paying attention.
              </p>
            </div>
            <div className="media-content-grid">
              <div>
                <h3>People first</h3>
                <p>
                  Travel stories are better when they begin with listening. The
                  aim is to approach each place with care, curiosity and respect
                  for the people who call it home.
                </p>
              </div>
              <div>
                <h3>Keep the camera honest</h3>
                <p>
                  Film and photography are ways to notice more. Not a reason to
                  step out of the moment, but an invitation to return to it
                  later.
                </p>
              </div>
            </div>
            <div className="media-cta">
              <p>
                Follow along for travel films, field notes and the places still
                on the list.
              </p>
              <a
                className="button button--dark"
                href="https://www.youtube.com/@jahnnyVLOGS/videos"
                target="_blank"
                rel="noreferrer"
              >
                Visit the YouTube channel <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
