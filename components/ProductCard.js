"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const {
    isInWishlist,
    toggleWishlist,
  } = useWishlist();
  const { addToCart } = useCart();
  const [showSizes, setShowSizes] = useState(false);

  const liked = isInWishlist(product.id);

  function handleWishlist(event) {
    event.preventDefault();
    event.stopPropagation();

    toggleWishlist(product);
  }

  function handleQuickAddToggle(event) {
    event.preventDefault();
    event.stopPropagation();
    setShowSizes(!showSizes);
  }

  function handleSizeSelect(event, size) {
    event.preventDefault();
    event.stopPropagation();
    addToCart(product, size, product.colors[0], 1);
    setShowSizes(false);
  }

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`}>
        <div className="product-image" style={{ position: "relative" }}>
          <Image
            src={product.image}
            alt={product.imageAlt || product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />

          {product.newArrival && (
            <span className="product-badge">
              New
            </span>
          )}

          <button
            type="button"
            className={`product-heart ${
              liked ? "wishlist-active" : ""
            }`}
            aria-label={
              liked
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            onClick={handleWishlist}
          >
            {liked ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            )}
          </button>

          <div className="quick-add-wrapper">
            {!showSizes ? (
              <button 
                type="button" 
                className="quick-add-btn"
                onClick={handleQuickAddToggle}
              >
                + Quick Add
              </button>
            ) : (
              <div className="quick-add-sizes">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    type="button"
                    className="quick-add-size-btn"
                    onClick={(e) => handleSizeSelect(e, size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>

      <div className="product-info">
        <h3 className="product-name">
          {product.name}
        </h3>

        <div className="product-price-row">
          <span className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.oldPrice && (
            <span className="product-old-price">
              ₹
              {product.oldPrice.toLocaleString(
                "en-IN"
              )}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}