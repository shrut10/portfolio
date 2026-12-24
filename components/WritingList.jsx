const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function EssayDate({ published }) {
  return <time dateTime={published}>{dateFormat.format(new Date(published))}</time>;
}

export default function WritingList({ posts }) {
  return (
    <ul className="essays">
      {posts.map(post => (
        <li key={post.link}>
          <a href={post.link} target="_blank" rel="noopener noreferrer">
            <EssayDate published={post.published} />
            <div><h3>{post.title}</h3><p>{post.excerpt}</p></div>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
