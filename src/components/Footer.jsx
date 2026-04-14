export default function Footer() {
  return (
    <footer className="footer fade-in">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4 className="footer-col-title">Portfolio</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Explore</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#experience">Experience</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Media</h4>
            <ul>
              <li><a href="https://github.com/harshahlawat" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://linkedin.com/in/harshahlawat" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="mailto:contact@example.com">Email</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Legal</h4>
            <ul>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
            <p className="footer-copyright">© {new Date().getFullYear()} Harsh Ahlawat</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
