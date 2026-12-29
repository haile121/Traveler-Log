import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="wordmark" href="/">
              JANNY<span className="wordmark-dot">.</span>
            </Link>
            <p>Places, people & the stories between.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link href="/#destinations">Explore</Link>
            <Link href="/stories">Stories</Link>
            <Link href="/about">About</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/recommendations">Travel notes</Link>
            <Link href="/media-kit">Media kit</Link>
            <Link href="/#newsletter">Newsletter</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="footer-social">
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
              YouTube <ArrowUpRight size={12} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <ArrowUpRight size={12} />
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
              TikTok <ArrowUpRight size={12} />
            </a>
          </div>
          <div className="footer-contact">
            <small>For thoughtful collaborations</small>
            <Link href="/contact">hello@jannytravels.example</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} JANNY — A travel journal</span>
          <span>Made slowly, somewhere on the road</span>
          <span>All images are illustrative sample photography</span>
        </div>
      </div>
    </footer>
  );
}
