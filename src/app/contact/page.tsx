import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import { ContactForm } from "@/components/interactions";

export const metadata: Metadata = {
  title: "Contact & collaborations",
  description:
    "Start a thoughtful conversation about a travel or creative partnership with Janny.",
};

export default function ContactPage() {
  return (
    <>
      <main id="main">
        <PageHero
          eyebrow="Good ideas begin here / Contact"
          title={
            <>
              LET’S MAKE
              <br />
              <em>something real.</em>
            </>
          }
          description="For collaborations, press, travel conversations and the plans not quite on paper yet."
          image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=85"
          imageAlt="Quiet mountains reflected in a lake"
        />
        <section className="page-section page-section--white">
          <div className="section-wrap contact-layout">
            <aside className="contact-aside">
              <span className="eyebrow eyebrow--blue">
                A note can go a long way
              </span>
              <h2>Tell us what you’re thinking.</h2>
              <p>
                For business inquiries, collaborations and everything else:{" "}
                <a href="mailto:hello@jannytravels.example">
                  hello@jannytravels.example
                </a>
              </p>
              <p>
                This is a frontend-only demo. Submissions are validated locally
                and are not sent or stored.
              </p>
              <div className="footer-social">
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  TikTok <ArrowUpRight size={12} />
                </a>
              </div>
              <p>
                Want a snapshot first?{" "}
                <Link href="/media-kit">Take a look at the media kit.</Link>
              </p>
            </aside>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
