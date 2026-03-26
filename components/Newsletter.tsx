'use client';

export default function Newsletter() {
  return (
    <section className="newsletter-section section-padding">
      <div className="wide-width">
        <h2 className="newsletter-heading">Stay in the Loop</h2>
        <p className="newsletter-desc">
          New posts on AI engineering, local-first systems, and lessons from
          shipping real products. No spam, no fluff -- just signal.
        </p>
        <form
          className="newsletter-input-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            className="newsletter-email-field"
            placeholder="engineer@terminal.sh"
            aria-label="Email address"
          />
          <button type="submit" className="newsletter-submit">
            Subscribe
          </button>
        </form>
        <p className="newsletter-hint">
          $ echo &quot;no spam, just signal&quot; | subscribe
        </p>
      </div>
    </section>
  );
}
