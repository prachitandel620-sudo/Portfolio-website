import React from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

import "./App.css";

function App() {
  const projects = [
    {
      title: "Amazon Clone",
      desc: "Modern Amazon Clone website built using HTML,CSS AND JAVASCRIPT with responsive UI design.",
      image:
        "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?q=80&w=1000&auto=format&fit=crop",
      link: 
        "https://amazon-clone-lovat-phi.vercel.app",
    },

    {
      title: "Quiz Application",
      desc: "Interactive Quiz Application created using HTML,CSS AND JAVASCRIPT   with score system.",
      image:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1000&auto=format&fit=crop",
    },

    {
      title: "Portfolio Website",
      desc: "Personal responsive portfolio website  using REACT JS showcasing skills and projects.",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <div className="main">

      {/* Navbar */}
      <nav className="navbar">

        <h1 className="logo">
          Portfolio
        </h1>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">

        {/* Left */}
        <div className="hero-left">

          <h2>Hello 👋</h2>

          <h1>
            I'm <span>Prachi Tnadel</span>
          </h1>

          <h3>
            Information Technology Student 
          </h3>

          <p>
            I am a student currently doing internship in ReactJS.
            I love building modern and responsive websites and
            creating attractive UI designs. I have created
            projects like Amazon Clone, Quiz Application using HTML,CSS and javascript
            AND i'm currently working on a Portfolio Website using ReactJS.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">

            <button className="btn1">
              Hire Me <FaArrowRight />
            </button>

            <a href="/Prachi Tandel Resume.pdf" download
            target="_blank"
            rel="noreferrer">
              <button className="btn2">
                View Resume
              </button>
            </a>

          </div>

          {/* Social Icons */}
          <div className="social-icons">

            <a href="/">
              <FaGithub />
            </a>

            <a href="/">
              <FaInstagram />
            </a>

            <a href="/">
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Right Image */}
        <div className="hero-right">

          <div className="profile-box">

            <img
              src="profile.jpeg"
              alt="profile"
            />

          </div>

        </div>

      </section>

      {/* About */}
      <section id="about" className="about">

        <h1 className="title">
          About Me
        </h1>

        <p>
          I am passionate about frontend development and currently
          learning ReactJS through internship and projects.
          I enjoy creating attractive UI designs and responsive
          websites with smooth user experiences.
        </p>

      </section>

      {/* Skills */}
      <section id="skills" className="skills">

        <h1 className="title">
          My Skills
        </h1>

        <div className="skills-container">

          {[
            "HTML",
            "CSS",
            "JavaScript",
            "Python",
            "Responsive Design",
          ].map((skill) => (

            <div className="skill-card" key={skill}>
              {skill}
            </div>

          ))}

        </div>

      </section>

      {/* Projects */}
      <section id="projects" className="projects">

        <h1 className="title">
          Projects
        </h1>

        <div className="project-container">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">

  <h2>{project.title}</h2>

  <p>{project.desc}</p>

  <a
    href={project.link}
    target="_blank"
    rel="noreferrer"
  >
    <button>
      View Project
    </button>
  </a>

</div>

            </div>

          ))}

        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="contact">

        <h1 className="title">
          Contact Me
        </h1>

        <p>📧 prachitandel620@gmail.com</p>

        <p>📱 +91 8980090724</p>

      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 Portfolio | All Rights Reserved
      </footer>

    </div>
  );
}

export default App;