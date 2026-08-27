import Link from "next/link";
import Image from "next/image";

export default function CategoryGrid() {
  const categories = [
    { name: "Dresses", href: "/shop?category=Dresses", image: "/images/products/satin-midi-dress-01.webp" },
    { name: "Co-ords", href: "/shop?category=Co-ords", image: "/images/products/linen-coord-01.webp" },
    { name: "Outerwear", href: "/shop?category=Outerwear", image: "/images/products/tailored-blazer-01.webp" },
    { name: "Bottoms", href: "/shop?category=Bottoms", image: "/images/products/pleated-skirt-01.webp" },
  ];

  return (
    <section className="container category-grid-section">
      <div className="section-label">Shop by Category</div>
      <div className="category-grid">
        {categories.map((category) => (
          <Link key={category.name} href={category.href} className="category-card">
            <div className="category-image-wrapper" style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image 
                src={category.image} 
                alt={category.name} 
                fill 
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="category-title">{category.name}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
