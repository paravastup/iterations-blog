import Link from 'next/link';
import TerminalBlock from './TerminalBlock';

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-grid wide-width">
        <div className="hero-left">
          <div className="hero-accent-bar" aria-hidden="true" />

          <p className="hero-label">Engineering Log</p>

          <h1 className="hero-headline">
            Iterations
            <br />
            <span className="accent">_</span>
          </h1>

          <p className="hero-subtitle">
            Hands-on AI engineering from the terminal up. Building local-first
            systems, shipping real products, and documenting every lesson learned
            along the way.
          </p>

          <div className="hero-stats">
            <span>
              <span className="stat-value">30+</span> projects
            </span>
            <span className="separator">//</span>
            <span>
              <span className="stat-value">1,500+</span> tests
            </span>
            <span className="separator">//</span>
            <span>
              <span className="stat-value">AI-native</span>
            </span>
          </div>

          <hr className="hero-rule" aria-hidden="true" />

          <Link href="/blog" className="hero-cta">
            Read the Log
            <span className="arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="hero-right">
          <TerminalBlock filename="builder.ts">
            <div className="terminal-line">
              <span className="t-comment">// what gets built here</span>
            </div>
            <div className="terminal-line t-blank" />
            <div className="terminal-line">
              <span className="t-keyword">const</span>{' '}
              <span className="t-operator">focus</span>{' '}
              <span className="t-operator">=</span>{' '}
              <span className="t-bracket">[</span>
            </div>
            <div className="terminal-line">
              &nbsp;&nbsp;
              <span className="t-string">&quot;local-first AI systems&quot;</span>
              <span className="t-operator">,</span>
            </div>
            <div className="terminal-line">
              &nbsp;&nbsp;
              <span className="t-string">&quot;on-device inference&quot;</span>
              <span className="t-operator">,</span>
            </div>
            <div className="terminal-line">
              &nbsp;&nbsp;
              <span className="t-string">&quot;full-stack prototypes&quot;</span>
              <span className="t-operator">,</span>
            </div>
            <div className="terminal-line">
              <span className="t-bracket">]</span>
              <span className="t-operator">;</span>
            </div>
            <div className="terminal-line t-blank" />
            <div className="terminal-line">
              <span className="t-function">ship</span>
              <span className="t-bracket">(</span>
              <span className="t-operator">focus</span>
              <span className="t-operator">,</span>{' '}
              <span className="t-bracket">{'{'}</span>
            </div>
            <div className="terminal-line">
              &nbsp;&nbsp;
              <span className="t-operator">tests:</span>{' '}
              <span className="t-number">1547</span>
              <span className="t-operator">,</span>{' '}
              <span className="t-operator">passing:</span>{' '}
              <span className="t-keyword">true</span>
            </div>
            <div className="terminal-line">
              <span className="t-bracket">{'}'}</span>
              <span className="t-bracket">)</span>
              <span className="t-operator">;</span>
            </div>
          </TerminalBlock>
        </div>
      </div>
    </section>
  );
}
