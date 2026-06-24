import "./App.css";

function App() {
  const skills = [
    "Python",
    "C",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MongoDB",
    "SQL",
    "Figma",
    "Canva",
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Febin Farha</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <img src="profile.jpeg" alt="Febin Farha" className="profile" />

        <h1>Febin Farha</h1>

        <h3>
          B.Tech CSE Student | Web Developer | UI/UX Enthusiast
        </h3>

        <p>
          Passionate about technology, creativity, web development,
          and user-centered design.
        </p>

        <div className="hero-buttons">
          <a
            href="https://github.com/FebinFarha"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/febin-farha"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am Febin Farha, a third-year B.Tech Computer Science and
          Engineering student passionate about technology, creativity,
          web development, and UI/UX design.
        </p>

        <p>
          I enjoy building modern, responsive web applications and
          designing user-friendly digital experiences that combine
          functionality with aesthetics.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects-grid">
          <div className="project-card">
            <h3>Job Recruitment Management System</h3>

            <p>
              A web-based platform that simplifies hiring by managing
              job postings, applications, candidate tracking, and
              recruitment workflows.
            </p>
          </div>

          <div className="project-card">
            <h3>Academic Calendar Management System</h3>

            <p>
              A centralized academic scheduling platform for managing
              events, examinations, holidays, and institutional
              announcements.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Education</h2>

        <div className="education-card">
          <h3>B.Tech in Computer Science & Engineering</h3>

          <p>Currently Pursuing Third Year</p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="contact-links">
          <a
      href="mailto:febinfarha596@gmail.com"
      target="_blank"
      rel="noreferrer"
    >
      Email Me
    </a>

          <a
            href="https://github.com/FebinFarha"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/febin-farha"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Febin Farha. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;