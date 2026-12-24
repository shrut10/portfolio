'use client';

import { useEffect, useRef } from 'react';
import { WIDTH, HEIGHT, paintSet } from './clearing';
import { makeWalkers, newApple, advance, drawCast } from './walkers';
import styles from './ThrongletField.module.css';

function animate(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
  const woods = new Image();
  const apple = new Image();
  const poses = new Image();
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const walkers = makeWalkers();
  const fruit = [];
  let ready = false, visible = false, disposed = false;
  let time = .4, timer, frame, last;

  function render(now) {
    if (disposed || !visible || !ready || document.hidden) return;
    const still = motion.matches;
    const dt = last ? Math.min((now-last)/1000, still ? .3 : .14) : 0;
    last = now;
    if (!still) time += dt;
    advance(walkers, fruit, dt, still);
    paintSet(ctx, woods, time);
    drawCast(ctx, walkers, fruit, apple, poses, time);
    // Hold each exposure for a tenth of a second. Reduced motion gives the
    // visitor just the discrete bite frames after a deliberate interaction.
    if (!still || fruit.length) {
      timer = window.setTimeout(() => { frame = requestAnimationFrame(render); }, still ? 280 : 91);
    }
  }

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
  }

  function sync() {
    stop();
    last = null;
    frame = requestAnimationFrame(render);
  }

  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  view.observe(canvas);
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  woods.src = '/art/close-clearing.webp?v=3';
  poses.src = '/art/walkers.webp';
  apple.src = '/art/apple.webp';
  Promise.all([woods.decode(), apple.decode(), poses.decode()]).then(() => {
    if (disposed) return;
    ready = true;
    sync();
  }).catch(() => {
    // Leave the static photograph in place if the browser lost its connection.
    if (!disposed && canvas.parentElement) canvas.parentElement.disabled = true;
  });

  return {
    drop(x,y) {
      if (fruit.length >= 24) return;
      fruit.push(newApple(x,y,motion.matches));
      stop();
      frame = requestAnimationFrame(render);
    },
    destroy() {
      disposed = true;
      stop();
      view.disconnect();
      motion.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
    }
  };
}

export default function ThrongletField() {
  const canvas = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    scene.current = animate(canvas.current);
    return () => scene.current?.destroy();
  }, []);

  function drop(event) {
    const bounds = canvas.current.getBoundingClientRect();
    if (event.detail === 0) scene.current?.drop(.5,.8);
    else scene.current?.drop((event.clientX-bounds.left)/bounds.width, (event.clientY-bounds.top)/bounds.height);
  }

  return (
    <figure className={styles.clearing}>
      <button type="button" className={styles.stage} aria-label="Drop an apple in the clearing" onClick={drop}>
        <canvas ref={canvas} width="1336" height="752" aria-hidden="true" />
      </button>
      <figcaption>
        <blockquote cite="https://recenserie.com/black-mirror-7x04-recensione-netflix-thronglets.html">
          “You’re looking at the first lifeforms in history whose biology is entirely digital.”
        </blockquote>
        <p>Colin Ritman <cite><a href="https://www.netflix.com/tudum/articles/black-mirror-plaything-ending-explained">Black Mirror, Plaything</a></cite></p>
      </figcaption>
    </figure>
  );
}
