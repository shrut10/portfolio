'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Nubia from '@/components/Nubia';
import { profile, ui } from '@/content/site';

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Nubia, home" title="Nubia">
          <Nubia />
        </Link>
        <nav aria-label="Main navigation" className="site-nav">
          {ui.navigation.map(({href,label}) => {
            const active = href === pathname || (href !== '/' && pathname.startsWith(href + '/'));
            return <Link key={href} href={href} aria-current={active ? 'page' : undefined}>{label}</Link>;
          })}
        </nav>
      </header>
      <main id="main" className="main-content" tabIndex={-1}>{children}</main>
      <footer className="footer-inner">
        <Link href="/about#contact">Contact</Link>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}
