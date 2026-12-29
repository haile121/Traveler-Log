"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Printer,
  Search,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { destinations, portfolioImages, stories } from "@/lib/content";

const navItems = [
  ["Home", "/"],
  ["Explore", "/#destinations"],
  ["Stories", "/#stories"],
  ["About", "/about"],
  ["Journal", "/portfolio"],
  ["Letters", "/#newsletter"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, menuOpen]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return [
      ...destinations
        .filter((item) =>
          `${item.name} ${item.region}`.toLowerCase().includes(term),
        )
        .map((item) => ({
          title: item.name,
          detail: `Destination · ${item.region}`,
          href: `/destinations/${item.slug}`,
        })),
      ...stories
        .filter((item) =>
          `${item.title} ${item.category}`.toLowerCase().includes(term),
        )
        .map((item) => ({
          title: item.title,
          detail: `Story · ${item.category}`,
          href: `/stories/${item.slug}`,
        })),
    ].slice(0, 6);
  }, [query]);

  return (
    <>
      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
      >
        <Link className="wordmark" href="/" aria-label="Janny home">
          JANNY<span className="wordmark-dot">.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <Link href={href} key={label}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-trigger"
            aria-label="Search stories and destinations"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={17} strokeWidth={1.6} />
          </button>
          <Link className="header-contact" href="/media-kit">
            Work together <ArrowUpRight size={14} />
          </Link>
          <button
            className="icon-button mobile-menu-trigger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <span className="eyebrow">Find your way</span>
            {navItems.map(([label, href], index) => (
              <Link key={label} href={href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>
                {label}
                <ArrowUpRight size={18} />
              </Link>
            ))}
            <button
              className="mobile-search-link"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search size={16} /> Search the journal
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSearchOpen(false);
            }}
          >
            <motion.section
              className="search-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Search the journal"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
            >
              <div className="search-panel-top">
                <span className="eyebrow">A little direction</span>
                <button
                  className="icon-button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
              <label className="search-field">
                <Search size={22} />
                <input
                  autoFocus
                  placeholder="Try Ethiopia, food, Paris…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <div className="search-results" aria-live="polite">
                {query.trim() ? (
                  results.length ? (
                    results.map((item) => (
                      <Link
                        href={item.href}
                        key={item.href}
                        onClick={() => setSearchOpen(false)}
                      >
                        <span>
                          <small>{item.detail}</small>
                          {item.title}
                        </span>
                        <ArrowUpRight size={18} />
                      </Link>
                    ))
                  ) : (
                    <p>
                      No stories found just yet. Try another place or feeling.
                    </p>
                  )
                ) : (
                  <p className="search-hint">
                    Search destinations, field notes and the little things in
                    between.
                  </p>
                )}
              </div>
              <div className="search-foot">
                <span>ESC</span> to close{" "}
                <span className="search-shortcut">JOURNAL / 2026</span>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "success">("idle");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState("error");
      return;
    }
    setState("success");
  }
  return (
    <form className="newsletter-form" onSubmit={submit} noValidate>
      <div className="newsletter-input-wrap">
        <input
          aria-label="Email address"
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setState("idle");
          }}
        />
        <button aria-label="Subscribe to the newsletter" type="submit">
          {state === "success" ? <Check size={20} /> : <ArrowRight size={20} />}
        </button>
      </div>
      <p
        className={`form-note ${state === "error" ? "form-note--error" : ""}`}
        aria-live="polite"
      >
        {state === "success"
          ? "You're on the list. No email was sent — this is a local demo."
          : state === "error"
            ? "That email doesn't look quite right. Give it another try."
            : "Occasional letters from the road. No spam, ever. Demo only — no email is sent."}
      </p>
    </form>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [inquiry, setInquiry] = useState("Brand collaborations");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSent(true);
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      {sent ? (
        <div className="contact-success" role="status">
          <span className="success-mark">
            <Check size={22} />
          </span>
          <span className="eyebrow">Message received</span>
          <h3>Thank you for reaching out.</h3>
          <p>
            This is a frontend demo, so your message has not been sent. A live
            site would confirm next steps here.
          </p>
          <button
            type="button"
            className="text-link"
            onClick={() => setSent(false)}
          >
            Send another message <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        <>
          <div className="form-row">
            <label>
              Your name
              <input
                name="name"
                required
                placeholder="Name"
                autoComplete="name"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Organization / brand
              <input
                name="organization"
                placeholder="Optional"
                autoComplete="organization"
              />
            </label>
            <label>
              What are you thinking?
              <select
                name="inquiry"
                value={inquiry}
                onChange={(event) => setInquiry(event.target.value)}
              >
                <option>Brand collaborations</option>
                <option>Sponsorship opportunities</option>
                <option>Tourism board partnerships</option>
                <option>Hotel & resort partnerships</option>
                <option>Press & media</option>
                <option>General inquiries</option>
              </select>
            </label>
          </div>
          {(inquiry.includes("partnership") ||
            inquiry.includes("Partnership") ||
            inquiry.includes("Hotel")) && (
            <p className="conditional-note">
              Tell us a little about your destination, property or campaign
              below.
            </p>
          )}
          <label>
            Your message
            <textarea
              name="message"
              required
              minLength={10}
              rows={4}
              placeholder="A few details about what you have in mind…"
            />
          </label>
          <div className="contact-submit-row">
            <p>Frontend demonstration. No message is transmitted.</p>
            <button className="button button--dark" type="submit">
              Send your note <ArrowUpRight size={16} />
            </button>
          </div>
        </>
      )}
    </form>
  );
}

export function DestinationFilter() {
  const [region, setRegion] = useState("All places");
  const [query, setQuery] = useState("");
  const options = [
    "All places",
    ...Array.from(new Set(destinations.map((place) => place.region))),
  ];
  const term = query.trim().toLowerCase();
  const shown = destinations.filter((place) => {
    const matchesRegion = region === "All places" || place.region === region;
    const matchesQuery =
      !term ||
      `${place.name} ${place.country} ${place.region} ${place.note}`
        .toLowerCase()
        .includes(term);
    return matchesRegion && matchesQuery;
  });
  return (
    <>
      <div className="filter-bar">
        <span className="eyebrow">A few places to begin</span>
        <div className="filter-controls">
          <input
            type="search"
            aria-label="Search destinations"
            placeholder="Search places…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select
            aria-label="Filter destinations by region"
            value={region}
            onChange={(event) => setRegion(event.target.value)}
          >
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      {shown.length ? (
        <div className="guide-grid">
          {shown.map((place) => (
            <Link
              href={`/destinations/${place.slug}`}
              className="guide-item"
              key={place.slug}
            >
              <div className="guide-image">
                <Image
                  src={place.image}
                  alt={place.imageAlt}
                  fill
                  sizes="(max-width: 700px) 90vw, 44vw"
                />
                <span className="guide-number">
                  {place.number} / FIELD GUIDE
                </span>
                <span className="guide-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="guide-copy">
                <div>
                  <span className="eyebrow">{place.region}</span>
                  <h3>{place.name}</h3>
                </div>
                <span className="guide-count">
                  {place.highlights.length} notes <ArrowUpRight size={14} />
                </span>
              </div>
              <p>{place.note}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty-results">
          No places match that search. Try another name or region.
        </p>
      )}
    </>
  );
}

export function StoryFilter() {
  const [category, setCategory] = useState("All stories");
  const categories = [
    "All stories",
    ...Array.from(new Set(stories.map((story) => story.category))),
  ];
  const visibleStories =
    category === "All stories"
      ? stories
      : stories.filter((story) => story.category === category);
  return (
    <>
      <div className="filter-bar">
        <span className="eyebrow">Field notes, in no particular order</span>
        <div className="filter-controls">
          <span>Browse by</span>
          <select
            aria-label="Filter stories by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="story-index">
        {visibleStories.map((story) => (
          <Link
            href={`/stories/${story.slug}`}
            className="story-index-card"
            key={story.slug}
          >
            <div className="story-index-image">
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 640px) 88vw, 30vw"
              />
            </div>
            <div className="story-meta">
              <span>{story.category}</span>
              <i />
              <span>{story.date}</span>
            </div>
            <h3>{story.title}</h3>
            <p>{story.excerpt}</p>
            <span className="text-link">
              Read the story <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}

export function PortfolioGallery() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : portfolioImages[active];
  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight")
        setActive((index) =>
          index === null ? 0 : (index + 1) % portfolioImages.length,
        );
      if (event.key === "ArrowLeft")
        setActive((index) =>
          index === null
            ? 0
            : (index - 1 + portfolioImages.length) % portfolioImages.length,
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);
  return (
    <>
      <div className="portfolio-grid">
        {portfolioImages.map((image, index) => (
          <button
            className={`portfolio-tile portfolio-tile--${image.shape}`}
            key={image.src}
            onClick={() => setActive(index)}
            aria-label={`View image: ${image.location}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 700px) 50vw, 35vw"
            />
            <span className="portfolio-caption">
              <span>{image.location}</span>
              <ArrowUpRight size={16} />
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph from ${current.location}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              className="lightbox-close"
              aria-label="Close image"
              onClick={() => setActive(null)}
            >
              <X size={22} />
            </button>
            <motion.div
              className="lightbox-image"
              initial={{ scale: 0.97 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="94vw"
                priority
              />
              <span>{current.location}</span>
            </motion.div>
            <button
              className="lightbox-next"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setActive((index) =>
                  index === null ? 0 : (index + 1) % portfolioImages.length,
                );
              }}
            >
              <ArrowRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="scroll-top"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
        >
          <ArrowDownRight size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX: progress }}
      transition={{ duration: 0 }}
    />
  );
}

export function PrintMediaKit() {
  return (
    <button
      className="button button--dark"
      type="button"
      onClick={() => window.print()}
    >
      Print / save as PDF <Printer size={15} />
    </button>
  );
}
