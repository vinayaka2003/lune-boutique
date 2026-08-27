import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import CategoryGrid from "@/components/CategoryGrid";
import products from "@/data/products";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="home-main">

      {/* Hero */}
      <section className="container hero">
        <div className="hero-image" style={{ position: "relative", width: "100%", height: "100%" }}>
          <Image
            src="/images/hero/main.webp"
            alt="LUNÉ Collection"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />

          <div className="hero-overlay" />

          <div className="hero-content">
            <div className="hero-label">Autumn / Winter 2026</div>

            <h1 className="hero-title serif animate-slide-up delay-1">
              Quiet confidence.
              <br />
              Beautifully worn.
            </h1>

            <p className="hero-description animate-slide-up delay-2">
              Contemporary pieces designed for effortless everyday elegance.
            </p>

            <div className="animate-slide-up delay-3">
              <Link href="#new-arrivals" className="hero-button glass-button">
                Shop New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <CategoryGrid />

      {/* Intro */}
      <section className="container intro">
        <div className="intro-grid">
          <div className="section-label">The LUNÉ Edit</div>

          <h2 className="intro-title">
            Modern silhouettes, elevated essentials and pieces made to stay in
            your wardrobe.
          </h2>
        </div>
      </section>

      {/* Products */}
      <section id="new-arrivals" className="container products-section">
        <div className="section-head">
          <div>
            <div className="section-label">Shop</div>
            <h2 className="section-title">New Arrivals</h2>
          </div>

          <Link href="/shop" className="view-all">
            View All
          </Link>
        </div>

        <div className="product-carousel">
          {products.slice(0, 5).map((product) => (
            <div className="carousel-item" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Bento Grid */}
      <section className="container editorial fade-in-section">
        <div className="bento-grid">
          <div className="bento-card bento-large">
            <div className="bento-image-wrapper" style={{ position: "relative" }}>
              <Image
                src="/images/editorial/editorial-01.webp"
                alt="New collection"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="bento-overlay" />
            <div className="bento-content">
              <p>Editorial</p>
              <h3>
                The art of
                <br />
                dressing simply.
              </h3>
              <Link href="/shop" className="bento-link">
                Discover the story
              </Link>
            </div>
          </div>

          <div className="bento-card bento-small">
            <div className="bento-image-wrapper" style={{ position: "relative" }}>
              <Image
                src="/images/editorial/editorial-02.webp"
                alt="LUNÉ fashion collection"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="bento-overlay" />
            <div className="bento-content">
              <p>Collection 01</p>
              <h3>
                Made for
                <br />
                your everyday.
              </h3>
              <Link href="/shop" className="bento-link">
                Shop Collection
              </Link>
            </div>
          </div>
          
          <div className="bento-card bento-small">
            <div className="bento-image-wrapper" style={{ position: "relative" }}>
              <Image
                src="/images/products/structured-handbag-02.webp"
                alt="Accessories"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="bento-overlay" />
            <div className="bento-content">
              <p>Accessories</p>
              <h3>
                Refined
                <br />
                Details.
              </h3>
              <Link href="/shop?category=Accessories" className="bento-link">
                Shop Bags
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand */}
      <section className="brand">
        <div className="container brand-inner">
          <div className="section-label">About LUNÉ</div>

          <div>
            <h2 className="brand-title">
              Thoughtful fashion without the noise.
            </h2>

            <p className="brand-description">
              LUNÉ brings together refined silhouettes, tactile fabrics and
              understated details for a wardrobe that feels personal,
              effortless and enduring.
            </p>

            <a href="#" className="text-link">
              Our Story
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container newsletter">
        <div className="section-label">Stay in the loop</div>

        <h2 className="newsletter-title">
          New drops,
          <br />
          thoughtfully delivered.
        </h2>

        <Newsletter />
      </section>
    </main>
  );
}