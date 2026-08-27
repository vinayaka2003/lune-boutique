"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import products from "@/data/products";
import CartDrawer from "@/components/CartDrawer";

const navigation = [
  { name: "New In", href: "/shop" },
  { name: "Dresses", href: "/shop?category=Dresses" },
  { name: "Tops", href: "/shop?category=Tops" },
  { name: "Co-ords", href: "/shop?category=Co-ords" },
  { name: "Bottoms", href: "/shop?category=Bottoms" },
];

export default function Header() {
  const { cartCount } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");

  const searchResults = search.trim()
    ? products
        .filter((product) =>
          `${product.name} ${product.category}`
            .toLowerCase()
            .includes(search.toLowerCase().trim())
        )
        .slice(0, 5)
    : [];

  function closePanels() {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearch("");
  }

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          {/* Categories Toggle */}
          <div className="header-left">
            <button
              type="button"
              className="categories-toggle"
              onClick={() => {
                setMenuOpen((open) => !open);
                setSearchOpen(false);
              }}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              )}
              <span className="categories-label">Shop</span>
            </button>
          </div>

          {/* Logo */}
          <Link
            href="/"
            className={`logo ${searchOpen ? 'hide-on-mobile' : ''}`}
            onClick={closePanels}
          >
            LUNÉ
          </Link>

          {/* Actions */}
          <div className="header-right">
            <div className="header-search-wrapper">
              <div 
                className={`header-search-bar ${searchOpen ? 'active' : ''}`}
                onClick={() => {
                  setSearchOpen(true);
                  setMenuOpen(false);
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input 
                  type="text"
                  placeholder='Search "LINEN SHIRTS"'
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => {
                    setSearchOpen(true);
                    setMenuOpen(false);
                  }}
                />
                {search && (
                  <button 
                    type="button" 
                    className="search-clear-inline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSearch("");
                    }}
                  >
                    ×
                  </button>
                )}
              </div>

              {searchOpen && (
                <>
                  <div className="search-dropdown-backdrop" onClick={() => setSearchOpen(false)} />
                  {search.trim() && (
                    <div className="header-search-dropdown">
                      {searchResults.length > 0 ? (
                        <div className="search-result-list-inline">
                          {searchResults.map((product) => (
                            <Link
                              key={product.id}
                              href={`/product/${product.slug}`}
                              className="search-result-item-inline"
                              onClick={closePanels}
                            >
                              <div className="search-result-image-inline">
                                <Image src={product.image} alt={product.name} fill sizes="40px" style={{ objectFit: "cover" }} />
                              </div>
                              <div className="search-result-content-inline">
                                <h3>{product.name}</h3>
                                <span>₹{product.price.toLocaleString("en-IN")}</span>
                              </div>
                            </Link>
                          ))}
                          <Link
                            href={`/shop?search=${encodeURIComponent(search)}`}
                            className="search-view-all-inline"
                            onClick={closePanels}
                          >
                            View all results
                          </Link>
                        </div>
                      ) : (
                        <div className="search-no-results-inline">
                          <p>No results for &quot;{search}&quot;</p>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            <Link
              href="/wishlist"
              className="header-action hide-on-mobile"
              onClick={closePanels}
              aria-label="Wishlist"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </Link>

            <button
              type="button"
              className="header-action cart-action hide-on-mobile"
              onClick={() => {
                setCartOpen(true);
                setSearchOpen(false);
                setMenuOpen(false);
              }}
              aria-label="Cart"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              {cartCount > 0 && <span className="cart-header-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      {/* Categories Panel */}
      {menuOpen && (
        <div className="categories-panel">
          <div className="container">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closePanels}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
      </header>
    </>
  );
}
