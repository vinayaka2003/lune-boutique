"use client";

export default function Error({ reset }) {
  return (
    <main className="error-page">
      <div className="container error-inner">
        <div className="section-label">Something went wrong</div>

        <h1 className="error-title">
          Please try
          <br />
          again.
        </h1>

        <p className="error-description">
          We couldn&apos;t load this page right now.
        </p>

        <button
          type="button"
          className="error-button"
          onClick={() => reset()}
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
