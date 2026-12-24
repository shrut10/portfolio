import Thumbnail from './Thumbnail';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function PublicationDate({ published }) {
  return <time dateTime={published}>{dateFormat.format(new Date(published))}</time>;
}

export default function WritingList({ posts, compact = false }) {
  return (
    <ul className={compact ? 'latest' : 'essays'}>
      {posts.map(post => (
        <li key={post.link}>
          <a href={post.link} target="_blank" rel="noopener noreferrer">
            <Thumbnail image={post.image} sizes={compact ? '88px' : '(max-width: 730px) 84px, 140px'} />
            <div className="essay-copy">
              <PublicationDate published={post.published} />
              <h3>{post.title}</h3>
              {!compact && <p>{post.excerpt}</p>}
            </div>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
