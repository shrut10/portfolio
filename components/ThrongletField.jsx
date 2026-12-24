'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ThrongletField.module.css';

const WIDTH = 360;
const HEIGHT = 256;
const DROP_TIME = .36;
const random = (low, high) => low + Math.random() * (high - low);
const palette = { o: '#ab702e', y: '#f6c855', l: '#ffe49a', b: '#538f9c', d: '#356574', w: '#fff9dd', k: '#323d30', r: '#dd8f57' };
// Original 16 × 19 pixel sprites; each row is a row of pixels, not an image file.
const sprite = [
  '......yy........', '.....ylly.......', '..yyyyllyyyyyy..', '.oyylllllyylllo.',
  '.oyylllllyylllo.', '..oyylllllyyyo..', '...yllllllly....', '...ywwlywwly....',
  '...ywklywkly....', '...ywklywkly....', '...ylllollly....', '....yllllly.....',
  '...yybbbbbbyy...', '..ylybbbbbblyl..', '...yybddbdbyy...', '.....bbbbbb.....',
  '.....yyyyyy.....', '.....yy..yy.....', '....ooo..ooo....',
];

const apple = [
  '....s.gg.', '....sgg..', '.rrrrrrr.', 'rwwrrrrrr', 'rwrrrrrrr',
  'rrrrrrrro', 'orrrrrroo', '.orrrroo.', '..oo.oo..',
];
const heart = [
  '.rr..rr.', 'rrrrrrrr', 'rwrrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..', '...rr...',
];
const fruitColours = { s: '#583b2c', g: '#75a542', r: '#ed4035', o: '#b42827', w: '#ffd997' };

function drawScene(ctx, creatures, time, thought, meal) {
  ctx.imageSmoothingEnabled = false;
  const rect = (colour, x, y, width, height) => {
    ctx.fillStyle = colour;
    ctx.fillRect(Math.round(x), Math.round(y), width, height);
  };
  // Original pixel landscape with overcast ridges, coastal firs and a wet clearing.
  const ridge = (colour, points, bottom) => {
    for (let i = 0; i < points.length - 1; i++) {
      const [left, top] = points[i];
      const [right, nextTop] = points[i + 1];
      for (let x = left; x < right; x += 2) {
        const y = Math.round((top + (nextTop - top) * (x - left) / (right - left)) / 2) * 2;
        rect(colour, x, y, 2, bottom - y);
      }
    }
  };
  const fir = (x, bottom, height, colour, trunk) => {
    rect(trunk, x - 1, bottom - height + 5, 3, height - 5);
    for (let y = 0; y < height - 7; y += 4) {
      const width = Math.max(2, Math.round(y * .25) + (Math.floor(y / 12) % 2 ? 2 : 0));
      rect(colour, x - width, bottom - height + y, width * 2 + 1, 4);
      if (y > 8) rect(colour, x - width - 2, bottom - height + y + 2, width * 2 + 5, 2);
    }
  };
  rect('#52616a', 0, 0, WIDTH, HEIGHT);
  rect('#596870', 0, 0, WIDTH, 20);
  rect('#5d6b73', 0, 20, WIDTH, 18);
  rect('#64727a', 0, 38, WIDTH, 17);
  // Broad cloud shelves keep the sky still while the creatures move.
  rect('#617078', 0, 12, 105, 4);
  rect('#617078', 82, 16, 92, 3);
  rect('#53636d', 201, 7, 159, 5);
  rect('#53636d', 236, 12, 124, 4);
  rect('#6a777e', 134, 35, 135, 4);
  rect('#6a777e', 103, 39, 142, 3);
  ridge('#465860', [[0,72],[30,59],[58,65],[110,29],[146,58],[174,53],[217,76],[267,48],[301,61],[330,45],[360,59]], 114);
  ridge('#354c54', [[0,91],[42,72],[69,79],[103,63],[144,81],[174,75],[217,95],[252,76],[283,66],[322,85],[360,78]], 126);
  rect('#697980', 0, 89, WIDTH, 4);
  rect('#5e7177', 34, 93, 265, 3);
  for (const [x, height] of [[8,46],[28,34],[51,54],[74,39],[96,49],[121,34],[145,30],[166,35],[190,29],[212,37],[236,41],[256,35],[281,54],[303,43],[327,60],[351,46]]) {
    fir(x, 124, height, '#2c4248', '#34494c');
  }
  rect('#566d71', 0, 110, WIDTH, 4);
  rect('#61777a', 34, 114, 288, 3);
  rect('#4c6265', 0, 117, WIDTH, 7);
  // Damp earth and a pale path leave the simulation's walking area open.
  rect('#293936', 0, 124, WIDTH, HEIGHT - 124);
  ridge('#344440', [[0,139],[32,130],[70,138],[105,127],[145,131],[177,127],[211,134],[250,129],[281,138],[324,132],[360,140]], HEIGHT);
  ridge('#404c46', [[100,256],[113,208],[143,185],[155,156],[178,124],[194,124],[207,157],[229,184],[249,209],[271,256]], HEIGHT);
  // Reflected strips of cloud in shallow water, deliberately muted.
  for (const [x, y, width] of [[151,144,36],[172,166,31],[148,188,47],[188,212,47],[130,233,34],[248,156,25],[68,181,23],[280,218,28]]) {
    rect('#34484a', x - 3, y - 1, width + 6, 4);
    rect('#687b7b', x, y, width, 1);
    rect('#4c6365', x + 5, y + 2, Math.max(8, width - 11), 1);
  }
  for (let i = 0; i < 68; i++) {
    const x = (i * 83 + 17) % WIDTH;
    const y = 133 + (i * 41) % 120;
    rect(i % 3 ? '#293c37' : '#4a5850', x, y, 2 + i % 4, 1);
  }
  // Near firs frame the clearing without blocking the creatures.
  fir(8, 161, 135, '#182d2a', '#293b32');
  fir(347, 165, 145, '#172d2b', '#2d3b32');
  fir(-10, 207, 126, '#142824', '#26392e');
  fir(368, 214, 139, '#122723', '#27392f');
  rect('#202e2a', 0, 247, WIDTH, 9);
  for (let i = 0; i < 25; i++) {
    const x = (i * 47 + 5) % WIDTH;
    rect('#293e33', x, 242 + i % 5, 9, 3);
    rect('#3e5042', x + 2, 240 + i % 5, 3, 3);
  }
  [...creatures].sort((a, b) => a.y - b.y).forEach(creature => {
    const frame = Math.floor(time * 6 + creature.phase) % 2;
    const bounce = creature.walking ? frame : 0;
    const x = Math.round(creature.x - 16);
    const y = Math.round(creature.y - 37 - bounce);
    rect('#22302d', x + 4, creature.y - 1, 24, 4);
    sprite.forEach((row, py) => [...row].forEach((pixel, px) => {
      if (!palette[pixel]) return;
      const step = py >= 17 && creature.walking ? (px < 8 ? frame : -frame) : 0;
      const look = pixel === 'k' && creature.direction < 0 ? -1 : 0;
      rect(palette[pixel], x + (px + look) * 2, y + py * 2 + step, 2, 2);
    }));
  });
  const icon = (rows, x, y) => rows.forEach((row, py) => {
    [...row].forEach((key, px) => {
      if (fruitColours[key]) rect(fruitColours[key], x + px * 2, y + py * 2, 2, 2);
    });
  });
  if (thought) {
    const x = Math.round(thought.owner.x);
    const y = Math.round(thought.owner.y) - 62;
    const cream = '#fff9dd';
    rect(cream, x - 11, y - 13, 22, 26);
    rect(cream, x - 15, y - 10, 30, 20);
    rect(cream, x - 17, y - 6, 34, 12);
    rect(cream, x + 6, y + 15, 5, 4);
    rect(cream, x + 2, y + 21, 3, 2);
    if (thought.fed) icon(heart, x - 8, y - 6);
    else icon(apple, x - 9, y - 9);
  }
  if (meal) {
    // The apple lands beside the walker, then rises to its mouth.
    const height = 86 * (1 - Math.min(1, meal.age / DROP_TIME) ** 2);
    const lift = Math.min(1, meal.bite / .2);
    const x = meal.x + (meal.owner.x - meal.x) * lift;
    const y = meal.y - height - lift * 9;
    if (!lift) rect('#1d2d25', meal.x - 9, meal.y - 1, 18, 3);
    icon(apple, x - 9, y - 18);
  }
}

// Six small territories keep neighbours out of each other’s way, even during a feed.
function newTarget(creature) {
  const { left, top } = creature;
  return { x: random(left, left + 76), y: random(top, top + 13) };
}

function walk(creature, target, distance) {
  const dx = target.x - creature.x;
  const dy = target.y - creature.y;
  const remaining = Math.hypot(dx, dy);
  creature.walking = remaining > distance;
  if (dx) creature.direction = Math.sign(dx);
  const fraction = creature.walking ? distance / remaining : 1;
  creature.x += dx * fraction;
  creature.y += dy * fraction;
}

export default function ThrongletField() {
  const canvas = useRef(null);
  const controls = useRef(null);
  const [paused, setPaused] = useState(null);
  const [feeding, setFeeding] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const creatures = Array.from({ length: 6 }, (_, i) => {
      const left = 32 + (i % 3) * 110;
      const top = i < 3 ? 130 : 220;
      const creature = {
        x: left + 32, y: top + 10, left, top,
        wait: i * .45, phase: i * 3, direction: 1, walking: false,
      };
      creature.target = newTarget(creature);
      return creature;
    });
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let still = preference.matches;
    let inView = false;
    let frame;
    let last;
    let time = 0;
    let meal = null;
    let thought = { owner: creatures[1], fed: false, until: 4 };
    let nextThought = random(8, 12);
    let lastFed;
    const draw = () => drawScene(ctx, creatures, time, thought, meal);
    function hungry() {
      const choices = creatures.filter(c => c !== lastFed);
      return choices[Math.floor(Math.random() * choices.length)];
    }

    function finishMeal() {
      lastFed = meal.owner;
      lastFed.walking = false;
      lastFed.wait = 1.5;
      lastFed.target = newTarget(lastFed);
      thought = { owner: lastFed, fed: true, until: time + 1.5 };
      nextThought = time + random(4, 7);
      meal = null;
      setFeeding(false);
      setCount(n => n + 1);
    }

    function feed() {
      if (meal && !still) return;
      if (!meal) {
        const owner = thought && !thought.fed ? thought.owner : hungry();
        const direction = owner.x < owner.left + 38 ? 1 : -1;
        const x = owner.left + (direction > 0 ? 76 : 0);
        const y = owner.top + 9;
        owner.direction = direction;
        owner.walking = false;
        meal = { owner, x, y, target: { x: x - direction * 12, y }, age: 0, bite: 0 };
        thought = null;
        setFeeding(true);
      }
      if (still) finishMeal();
      draw();
    }

    function update(dt) {
      time += dt;
      if (thought && time >= thought.until) thought = null;
      if (!meal && time >= nextThought) {
        thought = { owner: hungry(), fed: false, until: time + 3 };
        nextThought = time + random(8, 12);
      }
      for (const creature of creatures) {
        if (creature === meal?.owner) {
          meal.age += dt;
          if (meal.age < DROP_TIME) continue;
          walk(creature, meal.target, 38 * dt);
          if (!creature.walking) meal.bite += dt;
          if (meal.bite > .46) finishMeal();
        } else if (creature.wait > 0) {
          creature.wait -= dt;
        } else {
          walk(creature, creature.target, 12 * dt);
          if (!creature.walking) {
            creature.target = newTarget(creature);
            creature.wait = random(1, 3);
          }
        }
      }
    }

    function tick(now) {
      if (last == null) last = now;
      if (now - last >= 65) {
        update(Math.min((now - last) / 1000, .12));
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = null;
      if (!still && inView && !document.hidden) frame = requestAnimationFrame(tick);
      draw();
    }

    function pause(value) {
      still = value;
      setPaused(value);
      sync();
    }

    const onPreference = () => pause(preference.matches);
    controls.current = { feed, toggle: () => pause(!still) };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    observer.observe(element);
    preference.addEventListener('change', onPreference);
    document.addEventListener('visibilitychange', sync);
    onPreference();
    return () => {
      controls.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className={styles.field}>
      <canvas
        ref={canvas}
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label="Six golden Thronglets in a clearing among fir trees"
      />
      <div className={styles.copy}>
        <h2>Thronglets</h2>
        <p>
          {paused
            ? 'With the scene paused, you can feed a Thronglet straight away and a heart will appear above its head.'
            : 'Dropping an apple gives one Thronglet a new destination, with first dibs going to whoever has an apple in their thought bubble.'}
        </p>
        <div className="button-row">
          <button
            type="button"
            className="button button-green"
            disabled={paused === null}
            aria-disabled={feeding && !paused}
            onClick={() => controls.current?.feed()}
          >
            {paused ? 'Feed an apple' : 'Drop an apple'}
          </button>
          <button type="button" className="button" disabled={paused === null} onClick={() => controls.current?.toggle()}>
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
        <span role="status" className="sr-only">
          {feeding ? 'A Thronglet is on its way to the apple' : `Apples eaten: ${count}`}
        </span>
      </div>
    </div>
  );
}
