import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-image">
        {image && (
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" />
        )}
      </div>
      <div className="page-hero-content">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
