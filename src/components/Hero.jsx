export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <h1 className="hero-name fade-in">Harsh Ahlawat.</h1>
      <p className="hero-tagline fade-in fade-in-delay-1">
        Software Engineer | AI/ML Enthusiast | Full-Stack Developer
      </p>
      <div className="hero-buttons fade-in fade-in-delay-2">
        <button className="btn-primary" onClick={() => scrollTo('projects')}>
          View Projects
        </button>
        <button className="btn-secondary" onClick={() => scrollTo('contact')}>
          Contact Me
        </button>
      </div>
    </section>
  );
}
