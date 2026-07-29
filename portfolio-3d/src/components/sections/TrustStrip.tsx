const TECHNOLOGIES = ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Three.js"];

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Core technologies">
      <div className="container">
        <span className="trust-label">Core technologies</span>
        <div className="trust-items">
          {TECHNOLOGIES.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
