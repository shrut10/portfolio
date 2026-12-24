import { about, profile, contact, ui } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('about');

export default function About() {
  return (
    <>
      <StructuredData data={pageData('about')} />
      <header className="page-heading">
        <h1>{about.title}</h1>
      </header>
      <div className="about-story prose">
        <p>{about.intro}</p>
        <section className="prose" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.note}</p>
          <div className="button-row">
            <a className="button button-green" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            {ui.contactLinks.map(({ title, key }) => (
              <a key={key} className="button" href={profile[key]} target="_blank" rel="noopener noreferrer">
                {title} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
