import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About — LUNÉ",
  description:
    "Discover the story behind LUNÉ.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="about-hero">
        <div className="container about-hero-inner">
          <div className="section-label">
            About LUNÉ
          </div>
          <h1 className="about-title">
            Fashion with
            <br />
            room to breathe.
          </h1>

          <p className="about-intro">
            LUNÉ is a contemporary fashion label built
            around thoughtful design, understated
            silhouettes and pieces made to become part
            of your everyday wardrobe.
          </p>
        </div>
      </section>

      <section className="container about-story">
        <div className="about-image" style={{ position: "relative", minHeight: "400px" }}>
          <Image
            src="/images/about/about-01.webp"
            alt="LUNÉ fashion editorial"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="about-copy">
          <div className="section-label">
            Our Philosophy
          </div>

          <h2>
            Less noise.
            <br />
            More intention.
          </h2>

          <p>
            We believe clothing should feel effortless.
            LUNÉ brings together considered proportions,
            tactile fabrics and refined details to create
            pieces that work beyond a single season.
          </p>

          <p>
            Every collection is designed with versatility
            in mind — clothes that move with you,
            rather than compete for attention.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="section-label">
            What We Value
          </div>

          <div className="values-grid">
            <div className="value">
              <span>01</span>
              <h3>Thoughtful Design</h3>
              <p>
                Clean silhouettes and details that feel
                intentional.
              </p>
            </div>

            <div className="value">
              <span>02</span>
              <h3>Everyday Elegance</h3>
              <p>
                Pieces designed to move effortlessly
                between moments.
              </p>
            </div>

            <div className="value">
              <span>03</span>
              <h3>Timelessness</h3>
              <p>
                A wardrobe designed beyond seasons and
                passing trends.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <div className="section-label">
            Discover LUNÉ
          </div>

          <h2>
            Find something
            <br />
            that feels like you.
          </h2>

          <Link
            href="/shop"
            className="about-cta-button"
          >
            Explore Collection
          </Link>
        </div>
      </section>
    </main>
  );
}
