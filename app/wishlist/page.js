"use client";

import Link from "next/link";
import WishlistCard from "@/components/WishlistCard";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const {
    wishlist,
    clearWishlist,
  } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <main>
        <section className="container empty-wishlist">
          <div className="section-label">
            Saved Pieces
          </div>

          <h1 className="empty-wishlist-title">
            Your wishlist is waiting.
          </h1>

          <p className="empty-wishlist-description">
            Save pieces you love and come back to
            them whenever you&apos;re ready.
          </p>

          <Link
            href="/shop"
            className="empty-cart-button"
          >
            Explore the Collection
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="container wishlist-page">
        <div className="wishlist-header">
          <div>
            <div className="section-label">
              Saved Pieces
            </div>

            <p className="wishlist-empty-text">
              You haven&apos;t added anything to your wishlist yet.
            </p>
          </div>

          <button
            type="button"
            className="clear-wishlist"
            onClick={clearWishlist}
          >
            Clear Wishlist
          </button>
        </div>

        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <WishlistCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
