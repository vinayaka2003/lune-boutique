"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("card");

  const shipping =
    cartTotal >= 1999 || cartTotal === 0 ? 0 : 99;

  const total = cartTotal + shipping;

  if (cart.length === 0) {
    return (
      <main>


        <section className="container checkout-empty">
          <div className="section-label">Checkout</div>

          <h1 className="checkout-empty-title">
            Your bag is empty.
          </h1>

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

  function handleSubmit(event) {
    event.preventDefault();

    alert(
      "Demo order placed successfully. No real payment has been processed."
    );
  }

  return (
    <main>


      {/* Checkout */}
      <section className="container checkout-page">
        <div className="checkout-heading">
          <div className="section-label">
            Secure Checkout
          </div>

          <h1 className="checkout-title">
            Checkout
          </h1>
        </div>

        <form
          className="checkout-layout"
          onSubmit={handleSubmit}
        >
          {/* Left */}
          <div className="checkout-form">
            {/* Contact */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span>01</span>

                <h2>Contact Information</h2>
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <label className="checkbox-row">
                <input type="checkbox" />

                <span>
                  Email me with updates and offers
                </span>
              </label>
            </section>

            {/* Delivery */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span>02</span>

                <h2>Delivery Address</h2>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="firstName">
                    First Name
                  </label>

                  <input
                    id="firstName"
                    type="text"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    type="text"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">
                  Address
                </label>

                <input
                  id="address"
                  type="text"
                  placeholder="Street address"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="apartment">
                  Apartment / Suite
                </label>

                <input
                  id="apartment"
                  type="text"
                  placeholder="Optional"
                />
              </div>

              <div className="form-grid three">
                <div className="form-group">
                  <label htmlFor="city">
                    City
                  </label>

                  <input
                    id="city"
                    type="text"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="state">
                    State
                  </label>

                  <input
                    id="state"
                    type="text"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="zip">
                    PIN Code
                  </label>

                  <input
                    id="zip"
                    type="text"
                    inputMode="numeric"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  required
                />
              </div>
            </section>

            {/* Shipping */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span>03</span>

                <h2>Shipping Method</h2>
              </div>

              <div className="shipping-method selected">
                <div className="shipping-radio">
                  <span />
                </div>

                <div className="shipping-content">
                  <strong>
                    Standard Delivery
                  </strong>

                  <small>
                    3–7 business days
                  </small>
                </div>

                <span>
                  {shipping === 0
                    ? "Free"
                    : `₹${shipping}`}
                </span>
              </div>
            </section>

            {/* Payment */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span>04</span>

                <h2>Payment</h2>
              </div>

              <div className="payment-methods">
                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "card"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("card")
                  }
                >
                  <span>Card</span>
                  <span className="payment-icon">
                    VISA
                  </span>
                </button>

                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "upi"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("upi")
                  }
                >
                  <span>UPI</span>
                  <span className="payment-icon">
                    UPI
                  </span>
                </button>

                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "cod"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("cod")
                  }
                >
                  <span>Cash on Delivery</span>
                  <span className="payment-icon">
                    COD
                  </span>
                </button>
              </div>

              {paymentMethod === "card" && (
                <div className="payment-details">
                  <div className="form-group">
                    <label htmlFor="cardNumber">
                      Card Number
                    </label>

                    <input
                      id="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="expiry">
                        Expiry Date
                      </label>

                      <input
                        id="expiry"
                        type="text"
                        placeholder="MM / YY"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="cvv">
                        Security Code
                      </label>

                      <input
                        id="cvv"
                        type="text"
                        placeholder="CVV"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="payment-details">
                  <div className="form-group">
                    <label htmlFor="upi">
                      UPI ID
                    </label>

                    <input
                      id="upi"
                      type="text"
                      placeholder="name@upi"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "cod" && (
                <div className="cod-message">
                  Pay when your order arrives.
                </div>
              )}
            </section>

            {/* Submit */}
            <button
              type="submit"
              className="place-order-button"
            >
              Place Order · ₹
              {total.toLocaleString("en-IN")}
            </button>

            <p className="checkout-security">
              🔒 Your information is securely handled.
            </p>
          </div>

          {/* Right */}
          <aside className="checkout-summary">
            <div className="section-label">
              Your Order
            </div>

            <div className="checkout-items">
              {cart.map((item) => (
                <div
                  className="checkout-item"
                  key={item.id}
                >
                  <div className="checkout-item-image" style={{ position: "relative" }}>
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      style={{ objectFit: "cover" }}
                    />

                    <span className="checkout-item-quantity">
                      {item.quantity}
                    </span>
                  </div>

                  <div className="checkout-item-info">
                    <h3>
                      {item.product.name}
                    </h3>

                    <p>
                      {item.color} · {item.size}
                    </p>
                  </div>

                  <strong>
                    ₹
                    {(
                      item.product.price *
                      item.quantity
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>

            {/* Coupon */}
            <div className="coupon">
              <input
                type="text"
                placeholder="Discount code"
              />

              <button type="button">
                Apply
              </button>
            </div>

            <div className="checkout-totals">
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
                  ₹{total.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <div className="checkout-benefits">
              <div>
                <span>✓</span>
                Secure checkout
              </div>

              <div>
                <span>✓</span>
                Easy 7-day returns
              </div>

              <div>
                <span>✓</span>
                Free shipping above ₹1,999
              </div>
            </div>
          </aside>
        </form>
      </section>
    </main>
  );
}
