import Image from "next/image";
import Link from "next/link";
import GlobeMount from "@/components/globe-mount";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import {
  creatorVideos,
  creatorStats,
  destinations,
  portfolioImages,
  recommendations,
  stories,
} from "@/lib/content";
import { NewsletterForm } from "@/components/interactions";
import SiteFooter from "@/components/site-footer";

const featured =
  destinations.find((place) => place.slug === "france") ?? destinations[0];
const leadStory =
  stories.find((story) => story.slug === "the-long-way-through-paris") ??
  stories[0];

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image">
            <Image
              src="/images/janny/lisbon-viewpoint.jpg"
              alt="Janny at a Lisbon viewpoint, with other visitors behind him"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-grain" />
          <div className="hero-globe-wrap">
            <GlobeMount />
            <div className="globe-label">
              Ethiopia<span>09° 01&apos; N / 38° 44&apos; E</span>
            </div>
          </div>
          <div className="hero-side-label">A travel journal by Janny</div>
          <span className="hero-index">VOL. 01 / THE OPEN ROAD</span>
          <span className="hero-side-blue" />
          <div className="hero-inner">
            <div className="hero-kicker">
              <span className="live-dot" /> Somewhere new, always
            </div>
            <h1 className="hero-title" id="hero-title">
              <span>THE WORLD IS</span>
              <span className="hero-title-blue">
                WAITING<span className="hero-period">.</span>
              </span>
            </h1>
            <p className="hero-copy">
              Discover places, people and experiences through the eyes of Janny.
            </p>
            <div className="hero-ctas">
              <Link className="button button--blue" href="#destinations">
                Explore the journey <ArrowRight size={16} />
              </Link>
              <Link className="button button--outline" href="#videos">
                <Play size={12} fill="currentColor" /> Watch my stories
              </Link>
            </div>
            <div className="hero-meta">
              <div className="hero-location">
                <small>Currently dreaming of</small>
                <strong>
                  {featured.name} <span>↗</span>
                </strong>
              </div>
              <a className="hero-scroll" href="#destinations">
                <span className="scroll-line" /> Scroll to wander
              </a>
              <span className="hero-index">01 — 04 / PLACES</span>
            </div>
          </div>
          <div
            className="hero-stats"
            role="group"
            aria-label="Janny's travel and social stats"
          >
            {creatorStats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.shortLabel}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <span className="ticker-copy" key={index}>
                <span>Places with a pulse</span>
                <b>✈</b>
                <span>People who stay with you</span>
                <b>✈</b>
                <span>Stories that take the long way</span>
                <b>✈</b>
                <span>Travel, felt not counted</span>
                <b>✈</b>
              </span>
            ))}
          </div>
        </div>

        <section className="destinations-section" id="destinations">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">
                  01 — Field notes from elsewhere
                </span>
                <h2>
                  THE WORLD,
                  <br />
                  THROUGH <em>MY LENS.</em>
                </h2>
              </div>
              <p className="section-intro">
                A collection of places that asked me to slow down, look closer,
                and stay a little longer.
              </p>
            </div>
            <div className="destination-feature">
              <Link
                href={`/destinations/${featured.slug}`}
                className="destination-feature-visual"
              >
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(max-width: 640px) 88vw, 55vw"
                />
                <span className="feature-index">
                  {featured.number} / {featured.region}
                </span>
                <span className="photo-caption">
                  A moment with Janny — {featured.country}
                </span>
              </Link>
              <div className="destination-copy">
                <span className="eyebrow">A favorite city on the road</span>
                <span className="destination-orbit">
                  A sense
                  <br />
                  of place
                </span>
                <h3>
                  {featured.name}
                  <span>calling.</span>
                </h3>
                <p>{featured.description}</p>
                <Link
                  className="text-link"
                  href={`/destinations/${featured.slug}`}
                >
                  Step inside {featured.name} <ArrowRight size={15} />
                </Link>
                <div className="destination-sidelist">
                  {destinations
                    .filter((place) => place.slug !== featured.slug)
                    .map((place) => (
                      <Link
                        href={`/destinations/${place.slug}`}
                        key={place.slug}
                      >
                        <small>
                          {place.number} / {place.region}
                        </small>
                        <span>{place.name}</span>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stories-section" id="stories">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--red">
                  02 — Notes from the road
                </span>
                <h2>
                  STORIES BEYOND
                  <br />
                  THE <em>FRAME.</em>
                </h2>
              </div>
              <p className="section-intro">
                Little dispatches about culture, unexpected kindness, and the
                meals that become memories.
              </p>
            </div>
            <article className="featured-story">
              <Link
                href={`/stories/${leadStory.slug}`}
                className="featured-story-image"
              >
                <Image
                  src={leadStory.image}
                  alt={leadStory.imageAlt}
                  fill
                  sizes="(max-width: 640px) 88vw, 55vw"
                />
                <span className="photo-caption">
                  {featured.name} / Field note no. 01
                </span>
              </Link>
              <div className="featured-story-copy">
                <div className="story-meta">
                  <span>{leadStory.category}</span>
                  <i />
                  <span>{leadStory.date}</span>
                  <i />
                  <span>{leadStory.readTime}</span>
                </div>
                <Link href={`/stories/${leadStory.slug}`}>
                  <h3>{leadStory.title}</h3>
                </Link>
                <p>{leadStory.excerpt}</p>
                <Link className="text-link" href={`/stories/${leadStory.slug}`}>
                  Read the story <ArrowRight size={15} />
                </Link>
              </div>
            </article>
            <div className="stories-list">
              {stories
                .filter((story) => story.slug !== leadStory.slug)
                .map((story) => (
                  <Link
                    className="story-row"
                    href={`/stories/${story.slug}`}
                    key={story.slug}
                  >
                    <div className="story-row-image">
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        sizes="105px"
                      />
                    </div>
                    <div className="story-row-copy">
                      <small>
                        {story.category} / {story.readTime}
                      </small>
                      <h4>{story.title}</h4>
                    </div>
                    <ArrowUpRight size={18} />
                  </Link>
                ))}
            </div>
          </div>
        </section>

        <section className="videos-section" id="videos">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">05 — Watch the journey</span>
                <h2>
                  STORIES IN
                  <br />
                  <em>motion.</em>
                </h2>
              </div>
              <p className="section-intro">
                Travel videos from Janny’s official YouTube channel. Press play
                to watch here, or visit the channel for more.
              </p>
            </div>
            <div className="video-grid">
              {creatorVideos.map((video) => (
                <article className="video-card" key={video.id}>
                  <div className="video-frame">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </article>
              ))}
            </div>
            <div className="video-channel-link">
              <a
                className="button button--outline"
                href="https://www.youtube.com/@jahnnyVLOGS/videos"
                target="_blank"
                rel="noreferrer"
              >
                More on YouTube <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="guide-band">
          <div className="guide-band-inner">
            <div>
              <span className="eyebrow">A good place to begin</span>
              <h2>
                Plan your next
                <br />
                little escape.
              </h2>
            </div>
            <Link className="button button--outline" href="/destinations">
              Browse the field guides <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        <section className="portfolio-section">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--blue">
                  03 — A visual notebook
                </span>
                <h2>
                  COLLECTING MOMENTS,
                  <br />
                  <em>NOT MILES.</em>
                </h2>
              </div>
              <p className="section-intro">
                A few frames from the in-between. The quiet bits are often the
                ones that stay.
              </p>
            </div>
            <div className="portfolio-preview">
              {portfolioImages.slice(0, 4).map((image) => (
                <Link
                  href="/portfolio"
                  className="portfolio-preview-tile"
                  key={image.src}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 45vw, 35vw"
                  />
                  <span>{image.location}</span>
                </Link>
              ))}
            </div>
            <div className="portfolio-link-row">
              <Link className="text-link" href="/portfolio">
                Enter the gallery <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="section-wrap about-grid">
            <div className="about-portrait">
              <Image
                src="/images/janny/janny-portrait-city.jpg"
                alt="Janny seated among ornate city buildings"
                fill
                sizes="(max-width: 640px) 76vw, 42vw"
              />
              <span className="portrait-caption">Behind the lens / Janny</span>
            </div>
            <div className="about-copy">
              <span className="eyebrow eyebrow--blue">A note from Janny</span>
              <h2>
                NOT JUST ABOUT
                <br />
                THE DESTINATION.
                <br />
                IT’S ABOUT <em>the journey.</em>
              </h2>
              <p>
                I’m Janny, an Ethiopian travel creator drawn to the details that
                make a place feel alive — its people, its rituals, its everyday
                beauty.
              </p>
              <p>
                This is a journal for the journeys that stay with us. Stories
                are shared with care, curiosity and room for the unexpected.
              </p>
              <div className="about-signoff">
                <span className="about-signoff-mark">J</span>
                <span>
                  <small>A little hello</small>
                  <strong>Janny</strong>
                </span>
              </div>
              <Link className="text-link" href="/about">
                Get to know me <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section className="recommendations-section">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow eyebrow--red">
                  04 — The considered edit
                </span>
                <h2>
                  THINGS THAT MAKE
                  <br />
                  THE JOURNEY <em>better.</em>
                </h2>
              </div>
              <p className="section-intro">
                A short list of useful companions, gathered from a life lived
                out of a bag.
              </p>
            </div>
            <div className="recommendation-list">
              {recommendations.map((item) => (
                <article className="recommendation-item" key={item.title}>
                  <div className="recommendation-thumb">
                    <Image src={item.image} alt="" fill sizes="90px" />
                  </div>
                  <div>
                    <small>{item.category}</small>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="recommendation-note">
              Personal editorial suggestions. No real affiliate partnerships or
              product links in this demo.
            </p>
            <div className="portfolio-link-row">
              <Link className="text-link" href="/recommendations">
                See the travel edit <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section className="newsletter-section" id="newsletter">
          <div className="section-wrap newsletter-grid">
            <div className="newsletter-copy">
              <span className="eyebrow">A letter from the road</span>
              <h2>
                THE WORLD
                <br />
                IN YOUR INBOX.
              </h2>
              <p>
                Get travel stories, destination inspiration and new adventures
                delivered straight to your inbox.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
