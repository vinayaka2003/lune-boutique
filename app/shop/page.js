"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

const categories = [
  "All",
  "Dresses",
  "Tops",
  "Co-ords",
  "Bottoms",
  "Accessories",
  "Outerwear",
];

function ShopContent() {
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const [sort, setSort] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query)
      );
    }

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "name":
        result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "newest":
        result.sort(
          (a, b) =>
            Number(b.newArrival) -
            Number(a.newArrival)
        );
        break;

      default:
        result.sort(
          (a, b) =>
            Number(b.featured) -
            Number(a.featured)
        );
    }

    return result;
  }, [category, search, sort]);

  return (
    <main>
      <section className="container shop-page">
        {/* Heading */}
        <div className="shop-header">
          <div>
            <div className="section-label">
              LUNÉ Collection
            </div>

            <h1 className="shop-title">
              All Pieces
            </h1>
          </div>

          <p className="shop-count">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1
              ? "product"
              : "products"}
          </p>
        </div>

        {/* Toolbar */}
        <div className="shop-toolbar">
          <div className="shop-categories">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`shop-filter ${
                  category === item ? "active" : ""
                }`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="shop-controls">
            <div className="shop-search">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search"
                aria-label="Search products"
              />
            </div>

            <select
              className="sort-select"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value)
              }
              aria-label="Sort products"
            >
              <option value="featured">
                Featured
              </option>

              <option value="newest">
                Newest
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>

              <option value="name">
                Name
              </option>
            </select>
          </div>
        </div>

        {/* Active search */}
        {(search || category !== "All") && (
          <div className="active-filters">
            <span>
              {search
                ? `Results for "${search}"`
                : `Category: ${category}`}
            </span>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear
            </button>
          </div>
        )}

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="shop-product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <div className="section-label">
              Nothing found
            </div>

            <h2>
              No pieces match your search.
            </h2>

            <p>
              Try another search or explore the full
              collection.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              View All Pieces
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container shop-page">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}