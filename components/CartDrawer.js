"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useEffect } from "react";

export default function CartDrawer({ open, onClose }) {
  const {
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const shipping =
    cartTotal >= 1999 || cartTotal === 0 ? 0 : 99;

  const total = cartTotal + shipping;

  if (!open) {
    return null;
  }

  return (
    <div className="cart-drawer-layer">
      <button
        type="button"
        className="cart-drawer-backdrop"
        onClick={onClose}
        aria-label="Close cart"
      />

      <aside className="cart-drawer">
        <div className="cart-drawer-header">
          <div>
            <div className="section-label">
              Your Selection
            </div>

            <h2>
              Bag{" "}
              <span>
                ({cartCount})
              </span>
            </h2>
          </div>

          <button
            type="button"
            className="cart-drawer-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-drawer-empty">
            <p>Your bag is currently empty.</p>

            <Link
              href="/shop"
              className="cart-drawer-shop"
              onClick={onClose}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cart.map((item) => (
                <article
                  className="cart-drawer-item"
                  key={item.id}
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={onClose}
                    className="cart-drawer-image"
                    style={{ position: "relative" }}
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="90px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>

                  <div className="cart-drawer-item-info">
                    <div>
                      <h3>
                        {item.product.name}
                      </h3>

                      <p>
                        {item.color} · {item.size}
                      </p>

                      <strong>
                        ₹
                        {item.product.price.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>

                    <div className="cart-drawer-item-bottom">
                      <div className="drawer-quantity">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="drawer-remove"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-drawer-bottom">
              <div className="drawer-total-row">
                <span>Subtotal</span>

                <strong>
                  ₹{cartTotal.toLocaleString("en-IN")}
                </strong>
              </div>

              <p className="drawer-shipping">
                {shipping === 0
                  ? "You qualify for free shipping."
                  : `Add ₹${(
                      1999 - cartTotal
                    ).toLocaleString(
                      "en-IN"
                    )} for free shipping.`}
              </p>

              <div className="drawer-total-row final">
                <span>Total</span>

                <strong>
                  ₹{total.toLocaleString("en-IN")}
                </strong>
              </div>

              <Link
                href="/cart"
                className="drawer-cart-button"
                onClick={onClose}
              >
                View Bag
              </Link>

              <Link
                href="/checkout"
                className="drawer-checkout-button"
                onClick={onClose}
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
