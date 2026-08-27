"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductActions({
  product,
  onAddedToBag,
}) {
  const { addToCart } = useCart();
  const router = useRouter();

  const [selectedSize, setSelectedSize] =
    useState(product.sizes[0]);

  const [selectedColor, setSelectedColor] =
    useState(product.colors[0]);

  const [quantity, setQuantity] = useState(1);

  function handleAddToBag() {
    addToCart(
      product,
      selectedSize,
      selectedColor,
      quantity
    );

    if (onAddedToBag) {
      onAddedToBag();
    }
  }

  return (
    <>
      <div className="option-group">
        <div className="option-header">
          <span>Colour</span>

          <span className="option-selected">
            {selectedColor}
          </span>
        </div>

        <div className="color-options">
          {product.colors.map((color) => (
            <button
              key={color}
              type="button"
              className={`color-option ${
                selectedColor === color
                  ? "selected-color"
                  : ""
              }`}
              onClick={() =>
                setSelectedColor(color)
              }
            >
              <span
                className={`color-swatch color-${color
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              />

              <span>{color}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="option-group">
        <div className="option-header">
          <span>Size</span>

          <button
            type="button"
            className="size-guide"
          >
            Size Guide
          </button>
        </div>

        <div className="size-options">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              className={`size-option ${
                selectedSize === size
                  ? "selected-size"
                  : ""
              }`}
              onClick={() =>
                setSelectedSize(size)
              }
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="quantity-group">
        <span>Quantity</span>

        <div className="quantity-control">
          <button
            type="button"
            onClick={() =>
              setQuantity((value) =>
                Math.max(1, value - 1)
              )
            }
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={() =>
              setQuantity((value) =>
                value + 1
              )
            }
          >
            +
          </button>
        </div>
      </div>

      <div className="detail-actions">
        <button
          type="button"
          className="add-to-bag"
          onClick={handleAddToBag}
        >
          Add to Bag
        </button>

        <button
          type="button"
          className="buy-now"
          onClick={() => {
            addToCart(
              product,
              selectedSize,
              selectedColor,
              quantity
            );

            router.push("/checkout");
          }}
        >
          Buy Now
        </button>
      </div>
    </>
  );
}