export default function Experience() {
  const experiences = [
    { name: 'Entrepreneur Club', year: '2025' },
    { name: 'Content Creator', year: '2026' },
    { name: 'Leadership', year: '2025' },
    { name: 'Teamwork', year: '2024' },
    { name: 'Football', year: '2023' },
    { name: 'Esports', year: '2024' },
  ];

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div className="experience-item fade-in" style={{ transitionDelay: `${index * 0.05}s` }} key={exp.name}>
              <span className="experience-name">{exp.name}</span>
              <span className="experience-year">{exp.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
