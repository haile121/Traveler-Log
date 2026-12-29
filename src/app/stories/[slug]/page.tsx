import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { stories } from "@/lib/content";
import SiteFooter from "@/components/site-footer";
import PageHero from "@/components/page-hero";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  return { title: story?.title ?? "Travel story", description: story?.excerpt };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow={`Journal / ${story.category}`}
          title={
            <>
              A story
              <br />
              <em>to carry.</em>
            </>
          }
          description={story.title}
          image={story.image}
          imageAlt={story.imageAlt}
        />
        <section className="page-section page-section--white">
          <div className="section-wrap">
            <div className="article-cover">
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                sizes="90vw"
                priority
              />
            </div>
            <div className="article-layout">
              <aside className="article-sidebar">
                <span className="eyebrow">{story.category}</span>
                <p>
                  {story.date}
                  <br />
                  {story.readTime}
                  <br />
                  Field note {story.number}
                </p>
                <Link className="text-link" href="/stories">
                  All stories <ArrowLeft size={14} />
                </Link>
              </aside>
              <article className="article-body" aria-label={story.title}>
                {story.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <p>
                  And just like that, it was time to go. The road carried on,
                  but the feeling came along for the ride.
                </p>
                <div className="article-nav">
                  <Link href="/stories">
                    <ArrowLeft size={14} /> Back to the journal
                  </Link>
                  <Link href="/destinations">
                    Explore a place <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
