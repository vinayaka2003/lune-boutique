"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const shipping =
    cartTotal >= 1999 || cartTotal === 0 ? 0 : 99;

  const finalTotal = cartTotal + shipping;

  if (cart.length === 0) {
    return (
      <main>


        <section className="container empty-cart">
          <div className="section-label">
            Your Bag
          </div>

          <h1 className="empty-cart-title">
            Your bag is empty.
          </h1>

          <p className="empty-cart-description">
            Discover the latest collection and find
            something that feels like you.
          </p>

          <Link
            href="/shop"
            className="empty-cart-button"
          >
            Continue Shopping
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main>


      <section className="container cart-page">
        <div className="cart-heading">
          <div>
            <div className="section-label">
              Your Selection
            </div>

            <h1 className="cart-title">
              Your Bag
            </h1>
          </div>

          <span className="cart-count">
            {cartCount} items
          </span>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.map((item) => (
              <article
                className="cart-item"
                key={item.id}
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  className="cart-item-image"
                  style={{ position: "relative" }}
                >
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    sizes="120px"
                    style={{ objectFit: "cover" }}
                  />
                </Link>

                <div className="cart-item-info">
                  <div>
                    <p className="product-category">
                      {item.product.category}
                    </p>

                    <h2 className="cart-item-name">
                      {item.product.name}
                    </h2>

                    <p className="cart-item-option">
                      Colour: {item.color}
                    </p>

                    <p className="cart-item-option">
                      Size: {item.size}
                    </p>
                  </div>

                  <div className="cart-item-bottom">
                    <div className="cart-quantity">
                      <button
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

                    <strong className="cart-item-price">
                      ₹
                      {(
                        item.product.price *
                        item.quantity
                      ).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>

                <button
                  className="remove-item"
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </button>
              </article>
            ))}
          </div>

          {/* Summary */}
          <aside className="cart-summary">
            <div className="section-label">
              Order Summary
            </div>

            <div className="summary-row">
              <span>Subtotal</span>

              <span>
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>

              <span>
                {shipping === 0
                  ? "Free"
                  : `₹${shipping}`}
              </span>
            </div>

            <div className="summary-total">
              <span>Total</span>

              <strong>
                ₹{finalTotal.toLocaleString("en-IN")}
              </strong>
            </div>

            <Link
              href="/checkout"
              className="checkout-button"
            >
              Proceed to Checkout
            </Link>

            <p className="summary-note">
              Taxes and final shipping charges are
              calculated at checkout.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
