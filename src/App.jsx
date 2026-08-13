import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "GEMORA",
    type: "COMMERCE INTELLIGENCE",
    description:
      "A premium e-commerce intelligence dashboard for monitoring revenue, orders, products, inventory and customer performance.",
    tags: ["React", "Vite", "Recharts", "Dashboard"],
    link: "https://gemora-001-gjh9bkidg-code-black1.vercel.app",
  },
  {
    number: "02",
    title: "Sudoku Analyzer",
    type: "ALGORITHM VISUALIZATION",
    description:
      "An interactive Sudoku analysis engine designed to visualize puzzle solving and provide an engaging user experience.",
    tags: ["JavaScript", "Algorithms", "UI"],
  },
  {
    number: "03",
    title: "Path Finder",
    type: "ALGORITHM VISUALIZATION",
    description:
      "An interactive pathfinding visualization demonstrating Dijkstra and A* algorithms through a visual grid.",
    tags: ["JavaScript", "Dijkstra", "A*"],
  },
  {
    number: "04",
    title: "Smart Traffic",
    type: "SYSTEM DESIGN",
    description:
      "A data-structure-driven smart traffic signal management system designed to organize and optimize traffic flow.",
    tags: ["Java", "DSA", "Data Structures"],
  },
  {
    number: "05",
    title: "Fake News Detection",
    type: "MACHINE LEARNING",
    description:
      "A machine learning project focused on identifying misleading and fake news using textual data and classification techniques.",
    tags: ["Python", "ML", "NLP"],
  },
  {
    number: "06",
    title: "Tic Tac Toe",
    type: "WEB APPLICATION",
    description:
      "A responsive interactive game focused on clean interface design, game logic and user interaction.",
    tags: ["JavaScript", "HTML", "CSS"],
  },
];

const skills = [
  {
    number: "01",
    title: "Languages",
    items: ["Java", "Python", "JavaScript", "HTML", "CSS"],
  },
  {
    number: "02",
    title: "Development",
    items: ["React", "Vite", "Git", "GitHub", "Responsive UI"],
  },
  {
    number: "03",
    title: "Computer Science",
    items: ["DSA", "OOP", "DBMS", "Algorithms"],
  },
  {
    number: "04",
    title: "AI / ML",
    items: ["Machine Learning", "NLP", "Data Analysis"],
  },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  }

  return (
    <div className={dark ? "portfolio dark" : "portfolio light"}>

      {/* NAVBAR */}
      <nav className="navbar">

        <button className="logo" onClick={() => scrollTo("home")}>
          T<span>.</span>
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("skills")}>Skills</button>
          <button onClick={() => scrollTo("projects")}>Projects</button>
          <button onClick={() => scrollTo("education")}>Education</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </div>

        <div className="nav-right">

          <button
            className="theme-button"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? "☀" : "☾"}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
          </button>

        </div>

      </nav>

      {/* HERO */}
      <section id="home" className="hero section">

        <div className="hero-grid"></div>

        <div className="hero-content">

          <div className="availability">
            <span className="pulse"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            TANISH<span>.</span>
          </h1>

          <div className="hero-role">
            <span>COMPUTER SCIENCE ENGINEER</span>
            <span className="role-line"></span>
            <span>DEVELOPER & BUILDER</span>
          </div>

          <p className="hero-description">
            I build thoughtful digital experiences, solve complex
            problems with algorithms, and explore the intersection
            of software, data and artificial intelligence.
          </p>

          <div className="hero-buttons">

            <button
              className="gold-button"
              onClick={() => scrollTo("projects")}
            >
              Explore my work ↓
            </button>

            <button
              className="outline-button"
              onClick={() => scrollTo("contact")}
            >
              Let's connect ↗
            </button>

          </div>

        </div>

        <div className="hero-side">

          <div className="vertical-text">
            PORTFOLIO / 2026
          </div>

          <div className="hero-index">
            <span>01</span>
            <div></div>
            <span>06</span>
          </div>

        </div>

        <div className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">

        <SectionLabel number="01" title="About" />

        <div className="about-grid">

          <div className="about-heading">
            <p>CURIOUS BY NATURE.</p>

            <h2>
              Building things
              <br />
              that <em>matter.</em>
            </h2>
          </div>

          <div className="about-text">

            <p className="large-text">
              I'm a Computer Science student and developer who
              enjoys turning ideas into working products.
            </p>

            <p>
              My interests span software development, data
              structures, algorithms, machine learning and modern
              web experiences. I enjoy taking a problem apart,
              understanding how it works, and building a solution
              from the ground up.
            </p>

            <p>
              From interactive visualizations to intelligent
              systems and polished interfaces, I'm always looking
              for the next thing to build and learn.
            </p>

            <div className="about-stats">

              <div>
                <strong>06+</strong>
                <span>PROJECTS</span>
              </div>

              <div>
                <strong>DSA</strong>
                <span>FOCUS</span>
              </div>

              <div>
                <strong>AI</strong>
                <span>EXPLORING</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills-section">

        <SectionLabel number="02" title="Skills" />

        <div className="skills-intro">

          <h2>
            Tools I use to turn
            <br />
            <em>ideas into reality.</em>
          </h2>

        </div>

        <div className="skills-grid">

          {skills.map((skill) => (

            <div className="skill-card" key={skill.title}>

              <div className="skill-number">
                {skill.number}
              </div>

              <div className="skill-icon">
                ◈
              </div>

              <h3>
                {skill.title}
              </h3>

              <div className="skill-items">

                {skill.items.map((item) => (
                  <span key={item}>
                    {item}
                  </span>
                ))}

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">

        <SectionLabel number="03" title="Selected Work" />

        <div className="projects-heading">

          <h2>
            Things I've
            <br />
            <em>built.</em>
          </h2>

          <p>
            A selection of projects across development,
            algorithms, data and artificial intelligence.
          </p>

        </div>

        <div className="projects-list">

          {projects.map((project) => (

            <article
              className="project-card"
              key={project.number}
            >

              <div className="project-number">
                {project.number}
              </div>

              <div className="project-main">

                <span className="project-type">
                  {project.type}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="project-tags">

                  {project.tags.map((tag) => (
                    <span key={tag}>
                      {tag}
                    </span>
                  ))}

                </div>

              </div>

              <div className="project-arrow">

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    ↗
                  </a>
                ) : (
                  "↗"
                )}

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* EDUCATION */}
      <section
        id="education"
        className="section education-section"
      >

        <SectionLabel
          number="04"
          title="Education"
        />

        <div className="education-card">

          <div className="education-year">
            2025 — PRESENT
          </div>

          <div className="education-main">

            <span>
              BACHELOR OF TECHNOLOGY
            </span>

            <h2>
              Computer Science & Engineering
            </h2>

            <p>
              KL University — KLH Aziz Nagar
            </p>

          </div>

          <div className="education-status">
            <span>
              UNDERGRADUATE
            </span>
          </div>

        </div>

      </section>

      {/* CURRENTLY BUILDING + ACHIEVEMENTS */}
      <section className="section credentials-section">

        <div className="credentials-grid">

          <div id="certifications">

            <SectionLabel
              number="05"
              title="Currently Building"
            />

            <div className="credential-list">

              <div className="credential">

                <span>01</span>

                <div>

                  <strong>
                    Software Development
                  </strong>

                  <p>
                    Continuously building projects with modern
                    web technologies, algorithms and data-driven
                    systems.
                  </p>

                </div>

                <span>↗</span>

              </div>

              <div className="credential">

                <span>02</span>

                <div>

                  <strong>
                    AI & Machine Learning
                  </strong>

                  <p>
                    Exploring machine learning, natural language
                    processing and intelligent software systems.
                  </p>

                </div>

                <span>↗</span>

              </div>

            </div>

          </div>

          <div id="achievements">

            <SectionLabel
              number="06"
              title="Achievements"
            />

            <div className="achievement-box">

              <div className="achievement-symbol">
                ✦
              </div>

              <div>

                <span>
                  HACKATHON
                </span>

                <h3>
                  DEPLOYTHON 2.0
                </h3>

                <p>
                  Built and deployed GEMORA — an e-commerce
                  intelligence dashboard during the deployment
                  hackathon.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="section contact-section"
      >

        <SectionLabel
          number="07"
          title="Contact"
        />

        <div className="contact-content">

          <p className="contact-small">
            HAVE AN IDEA?
          </p>

          <h2>
            Let's build
            <br />
            something <em>great.</em>
          </h2>

          <a
            className="email-link"
            href="mailto:pilly.tanishchandra@klh.edu.in"
          >
            pilly.tanishchandra@klh.edu.in ↗
          </a>

          <div className="social-links">

            <a
              href="https://github.com/tanishpilly"
              target="_blank"
              rel="noreferrer"
            >
              ◇ GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/tanish-chandra-pilly-ba44963aa/"
              target="_blank"
              rel="noreferrer"
            >
              ◇ LinkedIn
            </a>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer>

        <div>

          <strong>
            TANISH<span>.</span>
          </strong>

          <p>
            Designed & built with curiosity.
          </p>

        </div>

        <p>
          © 2026 TANISH. ALL RIGHTS RESERVED.
        </p>

        <button onClick={() => scrollTo("home")}>
          BACK TO TOP ↑
        </button>

      </footer>

    </div>
  );
}

function SectionLabel({ number, title }) {
  return (
    <div className="section-label">

      <span>
        {number}
      </span>

      <div></div>

      <strong>
        {title}
      </strong>

    </div>
  );
}

export default App;