import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import products from "@/data/products";
import ProductPageClient from "@/components/ProductPageClient";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    return {
      title: "Product Not Found | LUNÉ",
    };
  }

  return {
    title: `${product.name} | LUNÉ`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
    const { slug } = await params;

    const product = products.find((item) => item.slug === slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = products
        .filter(
            (item) =>
                item.category === product.category && item.id !== product.id
        )
        .slice(0, 4);

    return (
        <main>


            {/* Breadcrumb */}
            <div className="container product-breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/shop">Shop</Link>
                <span>/</span>
                <span>{product.name}</span>
            </div>

            {/* Product */}
            <section className="container product-detail">
                {/* Images */}
                <div className="product-gallery">
                    {product.images.map((image, index) => (
                        <div className="product-gallery-image" key={image} style={{ position: "relative" }}>
                            <Image
                                src={image}
                                alt={`${product.imageAlt || product.name} view ${
                                    index + 1
                                }`}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                style={{ objectFit: "cover" }}
                            />
                        </div>
                    ))}
                </div>

                {/* Information */}
                <div className="product-detail-info">
                    <div className="product-detail-top">
                        <div>
                            <p className="product-category">{product.category}</p>

                            <h1 className="product-detail-title">
                                {product.name}
                            </h1>
                        </div>

                        <button
                            className="detail-wishlist"
                            aria-label="Add to wishlist"
                        >
                            ♡
                        </button>
                    </div>

                    {/* Price */}
                    <div className="detail-price-row">
                        <span className="detail-price">
                            ₹{product.price.toLocaleString("en-IN")}
                        </span>

                        {product.oldPrice && (
                            <span className="detail-old-price">
                                ₹{product.oldPrice.toLocaleString("en-IN")}
                            </span>
                        )}
                    </div>

                    <p className="detail-description">
                        {product.description}
                    </p>

                    <ProductPageClient product={product} />

                    {/* Shipping */}
                    <div className="product-info-box">
                        <div className="info-row">
                            <span>Delivery</span>
                            <span>3–7 business days</span>
                        </div>

                        <div className="info-row">
                            <span>Shipping</span>
                            <span>Free above ₹1,999</span>
                        </div>

                        <div className="info-row">
                            <span>Returns</span>
                            <span>7-day easy returns</span>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="detail-accordion">
                        <details open>
                            <summary>Product Details</summary>

                            <ul>
                                {product.details.map((detail) => (
                                    <li key={detail}>{detail}</li>
                                ))}
                            </ul>
                        </details>

                        <details>
                            <summary>Shipping & Returns</summary>

                            <p>
                                Orders are dispatched within 1–2 business days.
                                Returns are accepted within 7 days of delivery on
                                eligible products.
                            </p>
                        </details>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="container related-products">
                    <div className="section-head">
                        <div>
                            <div className="section-label">
                                You may also like
                            </div>

                            <h2 className="section-title">
                                Complete the Look
                            </h2>
                        </div>
                    </div>

                    <div className="product-grid">
                        {relatedProducts.map((relatedProduct) => (
                            <ProductCard
                                key={relatedProduct.id}
                                product={relatedProduct}
                            />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}