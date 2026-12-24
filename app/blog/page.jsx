import WritingList from '@/components/WritingList';
import { markovPaper, posts, profile, ui } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('writing');

export default function Writing() {
  const essays = posts
    .map(({ title, excerpt, topic, published, link }) => ({ title, excerpt, topic, published, link }))
    .sort((a, b) => b.published.localeCompare(a.published));

  return (
    <>
      <StructuredData data={pageData('writing')} />
      <header className="page-heading writing-heading">
        <div>
          <h1>{ui.writingTitle}</h1>
          <p>{ui.writingIntro}</p>
        </div>
        <a href={profile.medium} className="button button-yellow" target="_blank" rel="noopener noreferrer">
          {ui.mediumButton} <span aria-hidden="true">↗</span>
        </a>
      </header>
      <section className="page-section" aria-labelledby="essay-archive">
        <div className="section-heading"><h2 id="essay-archive">Essays</h2></div>
        <WritingList posts={essays} compact />
      </section>
      <section className="page-section" aria-labelledby="maths-paper">
        <div className="section-heading"><h2 id="maths-paper">Mathematics</h2></div>
        <div className="writing-paper">
          <div><h3>{markovPaper.title}</h3><p>{markovPaper.excerpt}</p></div>
          <a href={markovPaper.link} className="button" target="_blank" rel="noopener noreferrer">
            Paper (PDF) <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
