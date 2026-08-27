import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">LUNÉ</div>

          <p className="footer-description">
            Contemporary fashion for modern women.
          </p>
        </div>

        <div>
          <h3 className="footer-heading">
            Shop
          </h3>

          <div className="footer-links">
            <Link href="/shop">
              New Arrivals
            </Link>

            <Link href="/shop?category=Dresses">
              Dresses
            </Link>

            <Link href="/shop?category=Tops">
              Tops
            </Link>

            <Link href="/shop?category=Accessories">
              Accessories
            </Link>
          </div>
        </div>

        <div>
          <h3 className="footer-heading">
            Help
          </h3>

          <div className="footer-links">
            <Link href="/about">
              About
            </Link>

            <Link href="/contact">
              Contact
            </Link>

            <Link href="#">
              Shipping
            </Link>

            <Link href="#">
              Returns
            </Link>

            <Link href="#">
              FAQ
            </Link>
          </div>
        </div>

        <div>
          <h3 className="footer-heading">
            Follow
          </h3>

          <div className="footer-links">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 LUNÉ</span>

        <div className="footer-bottom-links">
          <Link href="#">
            Privacy
          </Link>

          <Link href="#">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
