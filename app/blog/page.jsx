import WritingList from '@/components/WritingList';
import { markovPaper, essays, profile, ui } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('writing');

export default function Writing() {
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
        <WritingList posts={essays} />
        <details className="credits">
          <summary>Image credits</summary>
          <ul>
            {essays.filter(post => post.image?.credit).map(({ image, link }) => (
              <li key={link}>
                {image.creditUrl ? <a href={image.creditUrl}>{image.credit}</a> : image.credit}
                {image.licence && <> · <a href={image.licence.url}>{image.licence.label}</a></>}
                {image.creditNote && <> · {image.creditNote}</>}
              </li>
            ))}
          </ul>
        </details>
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
