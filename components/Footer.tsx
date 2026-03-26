import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid wide-width">
        <div>
          <p className="footer-logo-text">iterations_</p>
          <p className="footer-tagline">
            Engineering log. Hands-on AI, local-first systems, and lessons from
            shipping real products.
          </p>
        </div>

        <div>
          <p className="footer-nav-heading">Categories</p>
          <ul className="footer-nav-list">
            <li>
              <Link href="/category/llm-patterns">LLM Patterns</Link>
            </li>
            <li>
              <Link href="/category/local-first-ai">Local-First AI</Link>
            </li>
            <li>
              <Link href="/category/full-stack-ai">Full-Stack AI</Link>
            </li>
            <li>
              <Link href="/category/lessons-reflections">Lessons</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-nav-heading">Connect</p>
          <ul className="footer-nav-list">
            <li>
              <a
                href="https://github.com/prashanthparavastu"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-nav-heading">Meta</p>
          <ul className="footer-nav-list">
            <li>
              <Link href="/blog">All Posts</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom wide-width">
        <p className="footer-copyright">
          &copy; {year} Iterations. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
