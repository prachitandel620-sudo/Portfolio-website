import React from "react";

function ProjectCard({ title, desc, image, link }) {

  return (
    <div className="project-card">

      <img
        src={image}
        alt={title}
      />

      <div className="project-content">

        <h2>{title}</h2>

        <p>{desc}</p>

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
        >
          <button>
            View Project
          </button>
        </a>

      </div>

    </div>
  );
}

export default ProjectCard;