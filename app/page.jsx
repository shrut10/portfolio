import Link from 'next/link';
import Image from 'next/image';
import ThrongletField from '@/components/ThrongletField';
import PixelIcon from '@/components/PixelIcon';
import FeaturedProject from '@/components/FeaturedProject';
import WritingList, { EssayDate } from '@/components/WritingList';
import { home, posts, intentlab, genecraft, ui, profile } from '@/content/site';
import StructuredData from '@/components/StructuredData';
import { pageMetadata, pageData } from '@/lib/seo';

export const metadata = pageMetadata('home');

export default function Home() {
  const selectedEssays = [
    ...posts.filter(post => post.homeUpdate),
    ...posts.filter(post => !post.homeUpdate).slice(0, 2),
  ];
  const otherEssays = posts.filter(post => !selectedEssays.includes(post));

  return (
    <>
      <StructuredData data={pageData('home')} />
      <section className="cover" aria-labelledby="author-name">
        <div className="cover-copy">
          <h1 id="author-name">{profile.name}</h1>
          <p>{home.intro}</p>
          <Link href="/about" className="text-link">{home.moreAbout} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="landscape">
          <Image src="/art/valley.webp" width={1774} height={887} alt={home.valleyAlt} priority unoptimized />
        </div>
      </section>
      <section className="updates" aria-label="Updates">
        <article className="research-update" aria-labelledby="recognition-title">
          <p className="eyebrow">{home.newsLabel}</p>
          <h2 id="recognition-title">{home.newsTitle}</h2>
          <p>{home.newsText}</p>
          <div className="news-actions">
            <a className="button button-green" href={home.newsHref} target="_blank" rel="noopener noreferrer">{home.newsButton} <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={intentlab.recognitionUrl} target="_blank" rel="noopener noreferrer">{home.newsResourceLabel}{'\u00a0↗'}</a>
          </div>
        </article>
        <div className="essay-updates">
          <h2 className="eyebrow">Selected writing</h2>
          <ul role="list">
            {selectedEssays.map(post => (
              <li key={post.link}>
                <a href={post.link} target="_blank" rel="noopener noreferrer">
                  {post.image && <Image src={post.image.src} width={post.image.width} height={post.image.height} alt="" className={post.image.fit === 'contain' ? 'essay-update-diagram' : undefined} unoptimized />}
                  <span className="essay-update-copy"><span className="essay-update-title">{post.title}<span className="sr-only"> (Medium, opens in a new tab)</span></span>{post.homeUpdate && <span className="essay-update-excerpt">{post.excerpt}</span>}<EssayDate published={post.published} /></span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="page-section" aria-labelledby="projects-heading">
        <div className="section-heading">
          <div><h2 id="projects-heading">{home.projectsHeading}</h2><p>{home.projectsIntro}</p></div>
          <Link href="/projects" className="text-link">{ui.allProjects} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="featured-grid">
          <FeaturedProject compact project={intentlab} href="/projects/intentlab" titleId="home-intentlab" />
          <FeaturedProject compact project={genecraft} href="/projects/genecraft" titleId="home-genecraft" />
        </div>
      </section>
      <section className="page-section" aria-labelledby="writing-heading">
        <div className="section-heading">
          <div><h2 id="writing-heading">{home.writingHeading}</h2><p>{home.writingIntro}</p></div>
          <Link href="/blog" className="text-link">{ui.allWriting} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="writing-spread">
          <WritingList posts={otherEssays.slice(0, 3)} compact />
          <ThrongletField />
        </div>
      </section>
      <section className="contact-strip">
        <PixelIcon name="mail" />
        <div><h2>{home.contactHeading}</h2><p>{home.contactText}</p></div>
        <Link href="/contact" className="button">{ui.contactButton} <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
