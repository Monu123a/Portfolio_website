import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Stats from './components/Stats';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="portfolio-wrapper">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Mission />
        <div style={{ padding: '0 40px', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ height: '1px', background: 'var(--border-light)', margin: '40px 0' }} />
        </div>
        <About />
        <Skills />
        <div style={{ padding: '0 40px', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ height: '1px', background: 'var(--border-light)', margin: '40px 0' }} />
        </div>
        <Projects />
        <Stats />
        <div style={{ padding: '0 40px', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ height: '1px', background: 'var(--border-light)', margin: '40px 0' }} />
        </div>
        <Experience />
        <div style={{ display: 'flex', justifyContent: 'center', margin: '40px 0' }}>
          <div style={{ width: '400px', height: '300px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', position: 'relative', overflow: 'hidden' }}>
             <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} width="100" height="100" viewBox="0 0 100 100" fill="#ddd">
                <rect width="80" height="80" x="10" y="10" rx="4" />
             </svg>
             <div style={{ position: 'absolute', bottom: '20px', left: '20px' }}>
                <svg width="24" height="30" viewBox="0 0 24 30" fill="none" stroke="var(--text-primary)" strokeWidth="2">
                   <rect x="4" y="2" width="16" height="24" rx="8" />
                   <path d="M12 8v4" />
                   <path d="M12 26l-4 4h8l-4-4z" />
                </svg>
             </div>
          </div>
        </div>
        <div style={{ padding: '0 40px', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ height: '1px', background: 'var(--border-light)', margin: '40px 0' }} />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
