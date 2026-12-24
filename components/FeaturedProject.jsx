import Link from 'next/link';
import Thumbnail from './Thumbnail';

export default function FeaturedProject({ project, href, titleId }) {
  return (
    <article className="featured-project panel" aria-labelledby={titleId}>
      <div>
        <p className="eyebrow">{project.kind}</p>
        <h2 id={titleId}>
          <Link href={href}>
            {project.title}
            <Thumbnail image={project.image} sizes="(max-width: 730px) 116px, 184px" />
          </Link>
        </h2>
      </div>
      <div className="prose">
        <p>{project.description}</p>
        <div className="button-row">
          <Link className="button" href={href}>Project notes <span aria-hidden="true">→</span></Link>
          <a className="text-link" href={project.live || project.release} target="_blank" rel="noopener noreferrer">
            {project.live ? 'EEG replay' : project.releaseButton} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}
