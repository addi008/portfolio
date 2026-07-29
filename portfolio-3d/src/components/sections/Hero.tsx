import { Hero3D } from "@/components/three/Hero3D";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div>
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            Open to Software Engineering roles — 2026
          </div>

          <h1>
            Aditya Yadav — <span className="role">Full-Stack Engineer &amp; Cyber Security student.</span>
          </h1>

          <p className="hero-sub">
            Computer Science (Cyber Security) student at PSIT Kanpur, building full-stack
            applications and intrusion detection systems — from secure authentication and REST
            APIs to real-time network threat monitoring.
          </p>

          <div className="hero-actions">
            <Button as="a" href="#projects" variant="primary">
              View my work
            </Button>
            <Button as="a" href="/resume/Aditya_Yadav_Resume.pdf" download variant="ghost">
              Download résumé
            </Button>
          </div>

          <div className="stat-row">
            <div className="stat">
              <strong>3+</strong>
              <span>Full-stack &amp; ML projects</span>
            </div>
            <div className="stat">
              <strong>MERN</strong>
              <span>Core stack</span>
            </div>
            <div className="stat">
              <strong>Sec+</strong>
              <span>Cyber Security focus</span>
            </div>
          </div>
        </div>

        <div className="hero-canvas-wrap glass">
          <Hero3D />
          <span className="hero-canvas-caption">// system.render(node)</span>
        </div>
      </div>
    </section>
  );
}
