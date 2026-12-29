import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { destinations } from "@/lib/content";
import SiteFooter from "@/components/site-footer";
import PageHero from "@/components/page-hero";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place = destinations.find((item) => item.slug === slug);
  return { title: place ? `${place.name} field guide` : "Destination" };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const place = destinations.find((item) => item.slug === slug);
  if (!place) notFound();
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow={`${place.region} / Field guide ${place.number}`}
          title={
            <>
              {place.name}
              <br />
              <em>in passing.</em>
            </>
          }
          description={place.note}
          image={place.image}
          imageAlt={place.imageAlt}
        />
        <section className="page-section page-section--white">
          <div className="section-wrap">
            <div className="destination-detail-grid">
              <div className="destination-detail-copy">
                <span className="eyebrow eyebrow--blue">
                  A little more about {place.country}
                </span>
                <h2>
                  Leave room
                  <br />
                  for the <em>unexpected.</em>
                </h2>
                <p>{place.description}</p>
                <p>
                  These notes are a starting point for wandering — a few ideas
                  to help you find your own pace, listen closely and make space
                  for the detours.
                </p>
                <ul className="destination-detail-list">
                  {place.highlights.map((highlight, index) => (
                    <li key={highlight}>
                      <span>0{index + 1}</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link className="text-link" href="/stories">
                  Find a story from the road <ArrowRight size={15} />
                </Link>
              </div>
              <div className="destination-detail-image">
                <Image
                  src={place.image}
                  alt={place.imageAlt}
                  fill
                  sizes="(max-width: 640px) 88vw, 45vw"
                />
              </div>
            </div>
            <div className="article-nav">
              <Link href="/destinations">
                <ArrowLeft size={14} /> All destinations
              </Link>
              <Link href="/contact">
                Plan a collaboration <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
