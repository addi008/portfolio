export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span className="footer-left">© {new Date().getFullYear()} Aditya Yadav. Built with React &amp; Three.js.</span>
        <div className="footer-links">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
