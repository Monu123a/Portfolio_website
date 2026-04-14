export default function Skills() {
  const skills = [
    { name: 'HTML & CSS', icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /> },
    { name: 'JavaScript', icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /> },
    { name: 'React', icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /> },
    { name: 'Python', icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /> },
    { name: 'Node.js', icon: <path d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17" /> },
    { name: 'Express', icon: <path d="M19.428 15.428a2 2 0 0 0-1.022-.547l-2.387-.477a6 6 0 0 0-3.86.517l-.318.158a6 6 0 0 1-3.86.517L6.05 15.21a2 2 0 0 0-1.806.547M8 4h8l-1 1v5.172a2 2 0 0 0 .586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 0 0 9 10.172V5L8 4z" /> },
    { name: 'Machine Learning', icon: <path d="M18 20V10M12 20V4M6 20v-6" /> },
    { name: 'Git & Docker', icon: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /> }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item fade-in" style={{ transitionDelay: `${index * 0.1}s` }} key={skill.name}>
              <div className="skill-icon">
                <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  {skill.icon}
                </svg>
              </div>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
