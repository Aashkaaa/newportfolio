import "./App.css";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Aashka Pratap</h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section className="hero" id="home">
        <h1>Aashka Pratap</h1>

        <h2>Aspiring Full Stack Web Developer</h2>

        <p>
          Information Technology Student at Rajkiya Engineering College,
          Banda
        </p>

        <button>View My Projects</button>
      </section>

      {/* About */}
      <section className="about" id="about">
        <h2>About Me</h2>

        <p>
          Hello! I'm <strong>Aashka Pratap</strong>, an Information
          Technology student at Rajkiya Engineering College, Banda.
          I am passionate about Full Stack Web Development,
          Artificial Intelligence, and building modern web
          applications.
        </p>

        <p>
          I enjoy learning new technologies, solving real-world
          problems, and creating projects that improve my
          programming skills.
        </p>
      </section>

      {/* Skills */}
      <section className="skills" id="skills">
        <h2>My Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">HTML5</div>
          <div className="skill-card">CSS3</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Git</div>
          <div className="skill-card">GitHub</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">AI Tools</div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects" id="projects">
        <h2>My Projects</h2>

        <div className="projects-grid">

          <div className="project-card">
            <h3>Portfolio Website</h3>

            <p>
              A responsive portfolio website built using React to
              showcase my skills and projects.
            </p>

            <button>View Project</button>
          </div>

          <div className="project-card">
            <h3>AI Portfolio Assistant</h3>

            <p>
              An AI chatbot that answers questions about my
              education, skills and projects.
            </p>

            <button>Coming Soon</button>
          </div>

          <div className="project-card">
            <h3>Task Manager</h3>

            <p>
              A task management application with add, edit and
              delete functionality.
            </p>

            <button>Coming Soon</button>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Contact Me</h2>

        <p>Email: itsokayaashkaa@gmail.com</p>

        <p>LinkedIn: linkedin.com/in/AashkaPratap</p>

        <p>GitHub: github.com/Aashkaaa</p>
      </section>
    </>
  );
}

export default App;