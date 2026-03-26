export default function AboutSection() {
  return (
    <section className="about-section section-padding">
      <div className="wide-width">
        <p className="section-heading">About</p>
        <h2 className="section-title">Builder Identity</h2>

        <div className="about-grid">
          <div>
            <p className="about-bio-text">
              I ship software across every layer of the stack. From SAP enterprise
              systems to local-first AI assistants, from React Native mobile apps to
              bootable NixOS images. Over 30 projects, each one an iteration on the
              last.
            </p>
            <p className="about-bio-text">
              My work is defined by a bias toward shipping, test-driven development,
              and the belief that the best way to learn engineering is to build real
              things.
            </p>
            <p className="about-languages">
              Python // TypeScript // Rust // Swift // Dart // C // ABAP
            </p>
            <div className="about-stat-row">
              <div>
                <p className="about-stat-label">Projects Shipped</p>
                <p className="about-stat-value">30+</p>
              </div>
              <div>
                <p className="about-stat-label">Tests Written</p>
                <p className="about-stat-value">1,500+</p>
              </div>
              <div>
                <p className="about-stat-label">Stack Depth</p>
                <p className="about-stat-value">Full</p>
              </div>
            </div>
          </div>

          <div>
            <p className="about-stack-title">Tech Stack</p>
            <div className="about-stack-list">
              <div className="about-stack-item">
                <span className="about-stack-item-label">AI/ML</span>
                Ollama, Whisper, RAG, LLM Agents
              </div>
              <div className="about-stack-item">
                <span className="about-stack-item-label">Backend</span>
                Python, gRPC, Rust, PostgreSQL
              </div>
              <div className="about-stack-item">
                <span className="about-stack-item-label">Frontend</span>
                React, Next.js, TypeScript
              </div>
              <div className="about-stack-item">
                <span className="about-stack-item-label">Mobile</span>
                React Native, Expo, Flutter, Swift
              </div>
              <div className="about-stack-item">
                <span className="about-stack-item-label">Infra</span>
                NixOS, Docker, GitHub Actions, Supabase
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
