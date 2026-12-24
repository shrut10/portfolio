import Thumbnail from './Thumbnail';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card panel">
      <p className="eyebrow">{project.kind}</p>
      <h3>
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          <Thumbnail image={project.image} sizes="96px" fit="contain" />
          <span>{project.title}</span> <span className="arrow" aria-hidden="true">↗</span>
        </a>
      </h3>
      <p>{project.description}</p>
      <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </article>
  );
}
