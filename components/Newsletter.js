"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  }

  return (
    <>
      {submitted ? (
        <p className="newsletter-success">
          You&apos;re on the list. Thank you.
        </p>
      ) : (
        <form
          className="newsletter-form"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            placeholder="Your email address"
            aria-label="Email address"
            required
          />

          <button type="submit">
            Subscribe
          </button>
        </form>
      )}
    </>
  );
}
