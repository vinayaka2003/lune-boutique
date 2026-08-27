import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="container not-found-inner">
        <div className="section-label">404</div>

        <h1 className="not-found-title">
          This page
          <br />
          has moved.
        </h1>

        <p className="not-found-description">
          The page you&apos;re looking for doesn&apos;t exist or may have
          moved somewhere else.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="not-found-primary">
            Back Home
          </Link>

          <Link href="/shop" className="not-found-secondary">
            Explore Collection
          </Link>
        </div>
      </div>
    </main>
  );
}
