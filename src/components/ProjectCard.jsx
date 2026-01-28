import "./ProjectCard.css";

function ProjectCard({ project }) {
  const handleRepoClick = () => {
    window.open(project.github, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`project-card ${project.featured ? "featured" : ""}`}>
      {project.featured && (
        <span className="featured-badge">Featured</span>
      )}

      <div className="project-type">{project.type}</div>

      <h3 className="project-title">{project.title}</h3>

      <p className="project-description">{project.description}</p>

      <div className="project-tech">
        {project.tech.map((tech, index) => (
          <span key={index} className="tech-tag">
            {tech}
          </span>
        ))}
      </div>

      <div className="project-buttons">
        <button className="project-button secondary">
          Details
        </button>

        <button
          className="project-button primary"
          onClick={handleRepoClick}
        >
          View Repo
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
