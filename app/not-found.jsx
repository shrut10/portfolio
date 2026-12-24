import Link from 'next/link';

export default function NotFound() {
  return <section className="panel not-found prose"><h1>Page not found</h1>
    <Link href="/projects" className="button">Projects →</Link></section>;
}
