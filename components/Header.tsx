import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { href: '/category/llm-patterns', label: 'LLM Patterns' },
  { href: '/category/local-first-ai', label: 'Local-First AI' },
  { href: '/category/full-stack-ai', label: 'Full-Stack AI' },
  { href: '/category/lessons-reflections', label: 'Lessons' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner wide-width">
        <Link href="/" className="site-logo" aria-label="Iterations home">
          <span className="logo-cursor" aria-hidden="true" />
          iterations_
        </Link>

        <div className="header-right">
          <nav aria-label="Main navigation">
            <ul className="nav-tabs">
              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="nav-tab">
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
