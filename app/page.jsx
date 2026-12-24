import Link from 'next/link';
import ThrongletField from '@/components/ThrongletField';
import ThresholdStudy from '@/components/ThresholdStudy';
import { EssayDate } from '@/components/WritingList';
import { home, posts, intentlab, genecraft, projects } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('home');

export default function Home() {
  const essays = [...posts].sort((a,b) => b.published.localeCompare(a.published)).slice(0, 3);
  const woodland = projects.find(p => p.id === 'tree-outages');
  const selection = [
    [intentlab.title, home.eeg, '/projects/intentlab'],
    [genecraft.title, home.agents, '/projects/genecraft'],
    [woodland.title, home.wind, woodland.link],
  ];
  return (
    <>
      <StructuredData data={pageData('home')} />
      <div className="index-panels">
        <section className="panel project-index" aria-labelledby="selected">
          <div className="panel-head">
            <h1 id="selected">Selected projects</h1>
            <Link href="/projects" className="text-link">All projects <span aria-hidden="true">→</span></Link>
          </div>
          <ul>
            {selection.map(([title,detail,href]) => {
              const outside = href.startsWith('https:');
              return (
                <li key={href}>
                  <Link href={href} target={outside ? '_blank' : undefined} rel={outside ? 'noopener noreferrer' : undefined}>
                    <div><h2>{title}</h2><p>{detail}</p></div>
                    <span className="arrow" aria-hidden="true">{outside ? '↗' : '→'}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="panel recent" aria-labelledby="essays">
          <div className="panel-head">
            <h2 id="essays">Writing</h2>
            <Link href="/blog" className="text-link">All writing <span aria-hidden="true">→</span></Link>
          </div>
          <ul>
            {essays.map(post => (
              <li key={post.link}>
                <a href={post.link} target="_blank" rel="noopener noreferrer">
                  <div><EssayDate published={post.published}/><h3>{post.title}</h3></div>
                  <span className="arrow" aria-hidden="true">↗</span>
                </a>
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
