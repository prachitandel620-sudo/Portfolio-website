import React, { useState } from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";

import "./App.css";
import ProjectCard from "./ProjectCard";

function App() {

  // useState for Contact Form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  // Projects Data
  const projects = [
    {
      title: "Amazon Clone",
      desc: "Modern Amazon Clone website built using HTML, CSS and JavaScript with responsive UI.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
      link:
        "https://amazon-clone-lovat-phi.vercel.app",
    },

    {
      title: "Quiz Application",
      desc: "Interactive Quiz Application with score system using HTML, CSS and JavaScript.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      link:
        "file:///C:/Users/User/OneDrive/Desktop/INTERACTIVE-QUIZ-APPLICATION/index.html",
    },

    {
      title: "Portfolio Website",
      desc: "Responsive portfolio website using React JS showcasing skills and projects.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      link:
        "https://portfolio-website-inky-two-28.vercel.app/",
    },
  ];

  return (
    <div className="main">

      {/* Navbar */}
      <nav className="navbar">

        <h1 className="logo">Portfolio</h1>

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
            I'm <span>Prachi Tandel</span>
          </h1>

          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "React JS Developer",
              2000,
              "UI Designer",
              2000,
              "IT Student",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="typing"
          />

          <p>
            I am a student currently doing internship in ReactJS.
            I love building modern and responsive websites and
            creating attractive UI designs.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">

            <button className="btn1">
              Hire Me <FaArrowRight />
            </button>

            <a
              href="/Prachi Tandel Resume.pdf"
              download
              target="_blank"
              rel="noreferrer"
            >
              <button className="btn2">
                View Resume
              </button>
            </a>

          </div>

          {/* Social Icons */}
          <div className="social-icons">

            <a
              href="https://github.com/prachitandel620-sudo"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a   href="https://www.instagram.com/__prachi.02__/"
              target="_blank"
              rel="noreferrer"
              >
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/in/prachi-tandel-a8005739b/"
            target="_blank"
            rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Right */}
        <div className="hero-right">

          <div className="profile-box">

            <img
              src="/profile.jpeg"
              alt="profile"
            />

          </div>

        </div>

      </section>

      {/* About */}
      <section id="about" className="about">

        <h1 className="title">About Me</h1>

        <p>
          I am an Information Technology student with a strong interest in web development and Data Analytics. I enjoy creating modern and responsive websites and have good knowledge of HTML and CSS. I am passionate about learning new technologies and improving my skills in frontend development. 
          Apart from technology, I love sketching, which helps me express my creativity and attention to detail. My goal is to build a successful career in the field of Data Analytics while continuing to explore web development.
           My life mantra is: 
        "Never give up on your values."
        </p>

      </section>

      {/* Skills */}
      <section id="skills" className="skills">

        <h1 className="title">My Skills</h1>

        <div className="skills-container">

  {[
    { name: "HTML", level: "95%" },
    { name: "CSS", level: "90%" },
    { name: "JavaScript", level: "85%" },
    { name: "React JS", level: "40%" },
    { name: "Python", level: "55%" },
  ].map((skill, index) => (

    <div className="skill-box" key={index}>

      <div className="skill-info">
        <span>{skill.name}</span>
        <span>{skill.level}</span>
      </div>

      <div className="skill-bar">

        <div
          className="skill-progress"
          style={{ width: skill.level }}
        ></div>

      </div>

    </div>

  ))}

</div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">

        <h1 className="title">Projects</h1>

        <div className="project-container">

          {projects.map((project, index) => (

            <ProjectCard
              key={index}
              title={project.title}
              desc={project.desc}
              image={project.image}
              link={project.link}
            />

          ))}

        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="contact">

        <h1 className="title">Contact Me</h1>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Enter Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 Portfolio | All Rights Reserved
      </footer>

    </div>
  );
}

export default App;