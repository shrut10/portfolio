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
  [169, 86, -111, 91, 17], [160, 102, -23, 124, 18], [159, 99, 61, 103, 16],
  [238, 123, 97, 125, 13], [284, 193, 90, 99, 11], [180, 239, 53, 120, 13],
  [248, 6, 63, 104, 11], [228, 1, -3, 84, 15],
  [1473, 34, -131, 131, 14], [1445, 76, -22, 86, 13], [1535, 0, -49, 131, 15],
  [1650, 76, -108, 126, 16], [1563, 164, -60, 111, 14],
  [1601, 249, -83, 151, 16], [1551, 292, -127, 124, 14],
];

function wind(ctx, t) {
  for (const [x,y,span,length,r] of boughs) {
    const phase = 2.7 * t - x * .003 + y * .012;
    const gust = sin(phase) * (7 + 4 * cos(.9*t)) + 3 * sin(phase*2.4);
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
      shade.addColorStop(0, '#835333');
      shade.addColorStop(.18, '#263834');
      shade.addColorStop(.6, '#172423');
      shade.addColorStop(1, '#0a100f');
      oval(ctx, u, v, w, 2.15*w, shade, a);
      oval(ctx, u-3, v-w*.4, .14*w, 1.46*w, '#889e851b', a);
    }
  }
}

function waterfall(ctx,t) {
  // Water curls out over the lip, then accelerates down the left cliff.
  for (let i=0; i<8; i++) {
    const offset = i-3.5;
    for (let j=0; j<3; j++) {
      const p = (t * (1.23 + .012*i) + .618*i + j/3) % 1;
      const y = 344 + (p*.32 + p*p*.68)*202 + offset*1.35;
      const x = 339 + 12*(1-(1-p)**4) + offset*(4.8+p*1.4) + 1.5*sin(p*9+i);
      const length = 6 + p*11;
      const a = -.33*(1-p)**7 + .065*sin(p*11+i);
      const bright = offset > 0;
      oval(ctx,x+1,y+2,3.4,length,bright?'#8aa9b162':'#3258695c',a);
      oval(ctx,x-1,y,2.6,length,bright?'#ffe2bd85':'#badbf966',a);
      oval(ctx,x-2,y-2,1,length*.54,'#e7ffff66',a);
    }
  }
  for (let i=0; i<21; i++) {
    const p=(t*1.9+i*.618)%1, sign=i%2?1:-1;
    const x=351 + sign*(i%7*3 + p*(24+i%5*6));
    const y=561 - 4*p*(1-p)*(8+i%8*3) + 7*p;
    const r=1.5+(i%5)*.68;
    oval(ctx,x,y,r,r*1.45,'#b8dcddbd',sign*(1.1-2*p));
    oval(ctx,x-1,y-1,r*.61,r*.89,'#f4fffbbe');
  }
  for (let i=0;i<3;i++) {
    const p=(t*.65 + i/3)%1;
    ctx.beginPath();
    ctx.ellipse(362,570+9*p,36+87*p,4+13*p,0,-.26,1.94+i*.29);
    ctx.lineWidth = 3-1.6*p;
    ctx.strokeStyle = 'rgba(255,205,157,' + (.7*(1-p)) + ')';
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
      if (x < 318 || x > 1410) continue;
      const phase = t*(10.2+j*.52) + j*2.8;
      const beat = Math.min(1,Math.max(0, .55+sin(t*1.43+j*.76)));
      const y = 194 + dy + i*49 - 33*sin((x-360)/229) + 7*cos(t+j) + 2*beat*cos(phase);
      ctx.save();
      ctx.globalAlpha = Math.min(1,(x-318)/87,(1410-x)/120);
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
