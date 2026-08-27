import Link from "next/link";

export const metadata = {
  title: "Contact — LUNÉ",
  description: "Get in touch with LUNÉ.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <div className="section-label">Get in touch</div>

          <h1 className="contact-title">
            We’d love to
            <br />
            hear from you.
          </h1>

          <p className="contact-intro">
            Questions about an order, sizing, shipping, or simply want
            to say hello? Our team is here to help.
          </p>
        </div>
      </section>

      <section className="container contact-section">
        <div className="contact-info">
          <div className="contact-block">
            <div className="section-label">Customer Care</div>

            <a
              href="mailto:hello@lune-boutique.com"
              className="contact-link"
            >
              hello@lune-boutique.com
            </a>

            <p>Monday – Saturday · 10:00 – 18:00 IST</p>
          </div>

          <div className="contact-block">
            <div className="section-label">WhatsApp</div>

            <a href="tel:+919876543210" className="contact-link">
              +91 98765 43210
            </a>

            <p>Usually replies within a few hours.</p>
          </div>

          <div className="contact-block">
            <div className="section-label">Social</div>

            <a
              href="#"
              className="contact-link"
            >
              Instagram
            </a>

            <p>@lune.boutique</p>
          </div>

          <div className="contact-block">
            <div className="section-label">Studio</div>

            <p className="contact-address">
              LUNÉ Studio
              <br />
              Bengaluru, Karnataka
              <br />
              India
            </p>
          </div>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>

            <select id="subject" name="subject" defaultValue="">
              <option value="" disabled>
                Select a subject
              </option>
              <option value="order">Order Support</option>
              <option value="returns">Returns</option>
              <option value="sizing">Sizing</option>
              <option value="general">General Enquiry</option>
              <option value="collaboration">
                Collaboration
              </option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              rows="7"
              placeholder="Tell us how we can help..."
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
          >
            Send Message
          </button>
        </form>
      </section>

      <section className="contact-faq">
        <div className="container">
          <div className="section-label">Need help?</div>

          <h2 className="contact-faq-title">
            Frequently asked
            <br />
            questions.
          </h2>

          <div className="contact-faq-list">
            <details>
              <summary>
                How long does delivery take?
              </summary>

              <p>
                Standard delivery usually takes 3–7 business days
                depending on your location.
              </p>
            </details>

            <details>
              <summary>
                How do I return an item?
              </summary>

              <p>
                Eligible items can be returned within 7 days of
                delivery. Please contact customer care to begin a
                return.
              </p>
            </details>

            <details>
              <summary>
                How do I find my size?
              </summary>

              <p>
                Each product page includes a size guide and fit
                information to help you choose the best size.
              </p>
            </details>

            <details>
              <summary>
                Do you offer international shipping?
              </summary>

              <p>
                International shipping availability depends on the
                destination. Contact us before placing an order.
              </p>
            </details>
          </div>

          <Link
            href="/shop"
            className="contact-cta"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
