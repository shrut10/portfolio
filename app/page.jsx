import Link from 'next/link';
import ThrongletField from '@/components/ThrongletField';
import ThresholdStudy from '@/components/ThresholdStudy';
import Thumbnail from '@/components/Thumbnail';
import WritingList, { PublicationDate } from '@/components/WritingList';
import { featuredProjects, intentlab, updates, essays } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('home');

export default function Home() {
  return (
    <>
      <StructuredData data={pageData('home')} />
      <section className="updates" aria-labelledby="updates-title">
        <h1 id="updates-title">Updates</h1>
        <ul>
          {updates.map(({ published, headline, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <PublicationDate published={published} />
                <span>{headline}</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className="index-panels">
        <section className="panel recent" aria-labelledby="essays">
          <div className="panel-head">
            <h2 id="essays">Latest writing</h2>
            <Link href="/blog" className="text-link">All writing <span aria-hidden="true">→</span></Link>
          </div>
          <WritingList posts={essays.slice(0, 3)} compact />
        </section>
        <section className="panel project-index" aria-labelledby="selected">
          <div className="panel-head">
            <h2 id="selected">Selected projects</h2>
            <Link href="/projects" className="text-link">All projects <span aria-hidden="true">→</span></Link>
          </div>
          <ul>
            {featuredProjects.map(({project, href, summary}) => (
              <li key={href}>
                <Link href={href}>
                  <Thumbnail image={project.image} sizes="(max-width: 540px) 90px, 144px" />
                  <div><h3>{project.title}</h3><p>{summary}</p></div>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="panel notebook" aria-labelledby="experiment-title">
        <ThresholdStudy lab={intentlab.live} />
      </section>
      <details className="toy-panel">
        <summary>Thronglets <span>Interactive sketch</span></summary>
        <ThrongletField />
      </details>
    </>
  );
}
