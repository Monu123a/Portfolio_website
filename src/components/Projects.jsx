import carbnbImg from '../assets/carbnb.png';
import ecommerceImg from '../assets/ecommerce.png';
import portfolioImg from '../assets/portfolio.jpg';

export default function Projects() {
  const projects = [
    {
      title: 'Carbnb.',
      desc: 'Car rental & sharing platform with user authentication, booking, and payments. React, Node.js, Express, MongoDB.',
      image: carbnbImg,
      link: 'https://carbnb-pi.vercel.app'
    },
    {
      title: 'E-commerce site.',
      desc: 'Full-stack online shopping with user auth, order management, and secure payments. React, Node.js, Express, MongoDB.',
      image: ecommerceImg,
      link: 'https://project-e-commerce-f6om.vercel.app'
    },
    {
      title: 'ThrillQuest.',
      desc: 'A personal portfolio with modern UI—projects, skills, achievements. React, CSS, JavaScript.',
      image: portfolioImg,
      link: 'https://monu123a.github.io/s-w/'
    }
  ];

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects-grid">
          {projects.map((project, index) => (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-card fade-in" 
              style={{ transitionDelay: `${index * 0.1}s`, display: 'block' }} 
              key={project.title}
            >
              <div className="project-image" style={{ background: 'transparent' }}>
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} className="shape" />
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
