// Coordinates in the original clay set. Only the moving water and foliage are
// drawn over it, so the rocks, trunks and sky stay still from frame to frame.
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
  [169, 86, -111, 91, 18], [160, 102, -23, 124, 18], [159, 99, 61, 103, 16],
  [253, 135, 110, 124, 15], [318, 222, 102, 102, 13], [197, 265, 65, 129, 13],
  [256, 6, 72, 95, 11], [241, 1, -3, 90, 15],
  [1464, 35, -155, 123, 14], [1436, 67, -29, 85, 13], [1528, 0, -48, 127, 15],
  [1648, 73, -115, 133, 16], [1563, 164, -60, 123, 14],
  [1601, 249, -83, 151, 16], [1551, 292, -146, 124, 14],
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
      const shade = ctx.createLinearGradient(u-w, v-w, u+w, v+w);
      shade.addColorStop(0, '#31443f');
      shade.addColorStop(.37, '#1b2c29');
      shade.addColorStop(1, '#0a100f');
      oval(ctx, u, v, w, 2.15*w, shade, a);
      oval(ctx, u-3, v-w*.4, .14*w, 1.46*w, '#889e851b', a);
    }
  }
}

function waterfall(ctx,t) {
  // Accelerating filaments follow the existing vertical strands. A little
  // backscatter at the lip and a darker edge give each bead some thickness.
  for (let i=0; i<11; i++) {
    const offset = i-5;
    for (let j=0; j<4; j++) {
      const p = (t * (.99 + .012*i) + .618*i + .25*j) % 1;
      const y = 140 + (p*.32 + p*p*.68)*383;
      const x = 837 + offset*(6.5 + p*2.6) + 2.5*sin(p*9+i) + 1.5*cos(y*.04);
      const length = 9 + p*22;
      const width = i%3===0 ? 3.4 : 2.8;
      const a = .065*sin(p*11+i);
      const bright = Math.abs(offset) < 2;
      oval(ctx,x+1,y+2,width+1,length,bright?'#8aa9b162':'#3258695c',a);
      oval(ctx,x-1,y,width,length,bright?'#f6f3de85':'#bde7df66',a);
      oval(ctx,x-2,y-4,1.3,length*.64,'#e7ffff66',a);
    }
  }
  // Droplets leave the impact zone on short arcs, then merge into the pool.
  for (let i=0; i<30; i++) {
    const p=(t*1.8+i*.618)%1, sign=i%2?1:-1;
    const x=837 + sign*(i%7*7 + p*(50+i%5*11));
    const y=534 - 4*p*(1-p)*(13+i%8*6) + 7*p;
    const r=2+(i%5)*.95;
    oval(ctx,x,y,r,r*1.45,'#b8dcddbd',sign*(1.1-2*p));
    oval(ctx,x-1,y-1,r*.61,r*.89,'#f4fffbbe');
  }
  for (let i=0;i<4;i++) {
    const p=(t*.65 + i*.25)%1;
    ctx.beginPath();
    ctx.ellipse(839,543+12*p,64+148*p,4+18*p,0,.28+i*.53,2.86+i*.31);
    ctx.lineWidth = 4-2*p;
    ctx.strokeStyle = 'rgba(206,243,233,' + (.75*(1-p)) + ')';
    ctx.stroke();
  }
}

export function paintSet(ctx, background, t) {
  ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);
  wind(ctx, t);
  waterfall(ctx, t);
}
