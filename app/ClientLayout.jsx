'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Nubia from '@/components/Nubia';
import { profile, ui } from '@/content/site';

export default function ClientLayout({ children }) {
  const landscape = useRef(null);
  useEffect(() => {
    // Older browsers can still move the hills independently of the project list.
    if (CSS.supports('animation-timeline: scroll()') && CSS.supports('animation-range: 0px 700px')) return;
    const sky = landscape.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = -1;
    function paint() {
      frame = 0;
      const distance = still.matches ? 0 : Math.max(0, Math.min(700, window.scrollY));
      if (distance === previous) return;
      sky.style.transform = distance ? 'translateY(' + (distance * 145 / 700) + 'px)' : '';
      previous = distance;
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function sync() {
      window.removeEventListener('scroll', update);
      if (!still.matches) window.addEventListener('scroll', update, { passive: true });
      update();
    }
    sync();
    still.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      still.removeEventListener('change', sync);
    };
  }, []);
  const pathname = usePathname();
  const active = href => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <div className={pathname === '/' ? 'site-shell front' : 'site-shell inside'}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="hills" aria-hidden="true"><div className="horizon" ref={landscape} /></div>
      <header className="site-header">
        <div className="header-inner container">
          <Link className="brand" href="/" aria-label="Home" title="Nubia">
            <Nubia />
          </Link>
          <nav aria-label="Main navigation" className="site-nav">
            {ui.navigation.map(({href,label}) => (
              <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <a className="github" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <main id="main" className="container main-content" tabIndex={-1}>{children}</main>
      <footer className="container footer-inner">
        <Link href="/about#contact">Contact</Link>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}
