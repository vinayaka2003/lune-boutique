"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistCard({ product }) {
  const {
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  function handleMoveToBag() {
    const size = product.sizes?.[0] || "One Size";
    const color = product.colors?.[0] || "Default";

    addToCart(product, size, color, 1);
    removeFromWishlist(product.id);
  }

  return (
    <article className="wishlist-card">
      <div className="wishlist-image">
        <Link
          href={`/product/${product.slug}`}
          style={{ position: "relative", display: "block", width: "120px", height: "150px" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="120px"
            style={{ objectFit: "cover" }}
          />
        </Link>

        <button
          type="button"
          className="wishlist-remove"
          onClick={() =>
            removeFromWishlist(product.id)
          }
          aria-label={`Remove ${product.name}`}
        >
          ×
        </button>
      </div>

      <div className="wishlist-info">
        <div>
          <h2>{product.name}</h2>

          <p>
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>

        <button
          type="button"
          className="wishlist-bag-button"
          onClick={handleMoveToBag}
        >
          Move to Bag
        </button>
      </div>
    </article>
  );
}
