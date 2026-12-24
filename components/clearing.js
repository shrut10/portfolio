// Positions are measured in the original clay set, independently of screen size.
export const WIDTH = 1672;
export const HEIGHT = 941;
const { sin, cos, PI } = Math;

export function oval(ctx, x, y, rx, ry, colour, angle = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

// Each tip is rooted in an existing bough. A gust travels across the
// clearing, bending the soft ends more than the woody part of each branch.
const boughs = [
  [126, 86, -92, 93, 16], [148, 108, -2, 137, 19], [174, 106, 44, 149, 18],
  [222, 139, 34, 108, 16], [248, 142, 58, 81, 12], [256, 15, 62, 106, 13],
  [1464, 60, -106, 113, 15], [1494, 52, -66, 105, 13], [1531, 15, -25, 124, 17],
  [1564, 167, -76, 130, 18], [1627, 112, -27, 108, 14],
  [1552, 319, -111, 143, 18], [1607, 302, -51, 118, 17],
];

function wind(ctx, t) {
  // Let the thumbprints on the clay show through the moving tips.
  ctx.save();
  ctx.globalAlpha = .42;
  for (const [x,y,span,length,r] of boughs) {
    const phase = 2.7 * t - x * .003 + y * .012;
    const gust = sin(phase) * (5 + 3 * cos(.9*t)) + 2 * sin(phase*2.4);
    const dx = span + gust;
    const dy = length - gust * span / length * .58;
    const angle = -Math.atan2(dx, dy);
    const facing = Math.sign(span);
    for (let i = 0; i < 5; i++) {
      const f = .37 + i * .12;
      const u = x + dx*f, v = y + dy*f - sin(PI*f)*10;
      const w = r * (1 - .09*i);
      const a = angle + facing * (i%2 ? -.38 : .27) + .05 * sin(phase+i);
      const lit = x < WIDTH/2 ? 1 : -1;
      const shade = ctx.createLinearGradient(u+lit*w, v-w, u-lit*w, v+w);
      shade.addColorStop(0, '#436544');
      shade.addColorStop(.18, '#39583b');
      shade.addColorStop(.6, '#2b482e');
      shade.addColorStop(1, '#142a1b');
      oval(ctx, u, v, w, 2.15*w, shade, a);
      oval(ctx, u-3, v-w*.4, .14*w, 1.46*w, '#889e851b', a);
    }
  }
  ctx.restore();
}

function waterfall(ctx, t) {
  // Follow the curved lip, then spread the strands as they accelerate towards the pool.
  const strands = 18;
  for (let i = 0; i < strands; i++) {
    const lane = 2 * i / (strands - 1) - 1;
    for (let j = 0; j < 3; j++) {
      const p = (t * (1.07 + .06*sin(i*4)) + .618*i + j/3 + .18*sin(i*4+j)) % 1;
      const curl = 1 - (1-p)**7;
      const drop = .32*p + .68*p*p;
      const y = 234 + 329*drop + 5*lane;
      const halfWidth = 43 + 25*curl + 23*drop;
      const x = 522 + 17*curl + 4*drop + lane*halfWidth + 1.7*sin(p*9+i);
      const length = 6 + p*13 + 2*sin(3*i+j);
      const angle = -(.55 + .48*lane)*(1-p)**7 - .07*lane + .05*sin(p*11+i);
      oval(ctx, x+1, y+2, 3.7, length, '#32586936', angle);
      oval(ctx, x-1, y, 3, length, i%2 ? '#effcff6d' : '#badbf955', angle);
      oval(ctx, x-2, y-2, 1.2, length*.54, '#e7ffff55', angle);
    }
  }

  // Spray rebounds on both sides of the wider foam at the foot of the falls.
  for (let i = 0; i < 39; i++) {
    const p = (t*1.9 + i*.618) % 1;
    const side = i%2 ? 1 : -1;
    const x = 543 + side*(i%9*10 + p*(30+i%5*7));
    const y = 592 - 4*p*(1-p)*(16+i%8*4) + 11*p;
    const r = 1.7 + (i%5)*.72;
    oval(ctx, x, y, r, r*1.45, '#b8dcddbd', side*(1.1-2*p));
    oval(ctx, x-1, y-1, r*.61, r*.89, '#f4fffbbe');
  }
  for (let i = 0; i < 3; i++) {
    const p = (t*.65 + i/3) % 1;
    ctx.beginPath();
    ctx.ellipse(547, 618 + 2*p, 116 + 47*p, 13 + 13*p, 0, -.19, 1.94 + i*.29);
    ctx.lineWidth = 3 - 1.6*p;
    ctx.strokeStyle = 'rgba(156,210,240,' + (.7*(1-p)) + ')';
    ctx.stroke();
  }
}

// The wrist rises first, with the tips following a fraction of a beat later.
// During a glide the primaries fan out and the two wings level off.
function wing(ctx, side, phase, beat) {
  const sweep = sin(phase)*beat;
  const spread = 1 - .28 * Math.abs(sweep);
  const wrist = side*13*spread;
  const tip = side*28*spread - 5;
  const rise = -6 - sweep*9;
  const lift = -2 - sin(phase-.72)*beat*23;
  ctx.beginPath();
  ctx.moveTo(5,0);
  ctx.quadraticCurveTo(wrist*.6,rise-3,wrist,rise);
  ctx.quadraticCurveTo(tip-side*6,lift-3,tip,lift);
  ctx.lineTo(tip-side*5,lift+1);
  ctx.lineTo(tip-side*2,lift+3);
  ctx.quadraticCurveTo(wrist,rise+9,-5,2);
  ctx.fill();
}

function bird(ctx,x,y,size,phase,beat) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(size,size);
  ctx.rotate(-.09 + .08*cos(phase)*beat);
  const ink='#070811';
  ctx.fillStyle=ink;
  wing(ctx,1,phase,beat);
  ctx.beginPath();
  ctx.moveTo(-4,0);
  ctx.lineTo(-16,-1);
  ctx.lineTo(-14,4);
  ctx.lineTo(-3,2);
  ctx.lineTo(14,-2);
  ctx.lineTo(6,-4);
  ctx.fill();
  oval(ctx,0,0,8,3.1,ink);
  oval(ctx,7,-1.9,3.3,2.8,ink);
  wing(ctx,-1,phase,beat);
  ctx.restore();
}

// Stagger two small flocks so one is usually visible against the open sky.
const flight = [[0,0,1], [-65,28,.81], [-105,-16,.69], [-165,48,.75], [-215,24,.52]];
function birds(ctx,t) {
  for (let i=0; i<2; i++) {
    const lead = 180 + ((t*69 + 870 + i*740) % 1480);
    for (let j=0; j<flight.length-i*2; j++) {
      const [dx,dy,size] = flight[j];
      const x = lead + dx + sin(t*.82+j)*10;
      if (x < 325 || x > 1350) continue;
      const phase = t*(10.2+j*.52) + j*2.8;
      const beat = Math.min(1,Math.max(0, .55+sin(t*1.43+j*.76)));
      // Skim above the cliff and firs, then swoop through the gap by the moon.
      const gap = Math.max(0, 1 - ((x-1080)/305)**2);
      const y = 82 + 121*gap*gap + dy + i*18 + 7*cos(t+j) + 2*beat*cos(phase);
      ctx.save();
      ctx.globalAlpha = Math.min(1,(x-325)/83,(1350-x)/102);
      bird(ctx, x, y, size*(1-i*.26), phase, beat);
      ctx.restore();
    }
  }
}

export function paintSet(ctx, background, t) {
  ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);
  birds(ctx, t);
  wind(ctx, t);
  waterfall(ctx, t);
}
