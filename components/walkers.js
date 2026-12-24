import { WIDTH, HEIGHT, oval } from './clearing';

const random = (low, high) => low + Math.random() * (high - low);
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const palette = { o: '#ab702e', y: '#f6c855', l: '#ffe49a', b: '#538f9c', d: '#356574', w: '#fff9dd', k: '#323d30', r: '#dd8f57' };
// Original 16 × 19 pixel sprites; each row is a row of pixels, not an image file.
const sprite = [
  '......yy........', '.....ylly.......', '..yyyyllyyyyyy..', '.oyylllllyylllo.',
  '.oyylllllyylllo.', '..oyylllllyyyo..', '...yllllllly....', '...ywwlywwly....',
  '...ywklywkly....', '...ywklywkly....', '...ylllollly....', '....yllllly.....',
  '...yybbbbbbyy...', '..ylybbbbbblyl..', '...yybddbdbyy...', '.....bbbbbb.....',
  '.....yyyyyy.....', '.....yy..yy.....', '....ooo..ooo....',
];

// The original six pixel walkers keep their silhouettes and colours. The
// front row is closer to the camera, so both feet and apples scale with depth.
const scaleAt = y => 6.4 + (y - 650) / 110;
const distance = (a,b) => Math.hypot(b.x-a.x,b.y-a.y);
const homes = [[258,743],[520,842],[719,689],[961,816],[1175,722],[1391,854]];
export function makeWalkers() {
  return homes.map(([x,y],id) => ({
    x, y, id, home: {x,y}, direction: id%2 ? -1 : 1,
    wait: .7*id, path: 0, step: 0, fed: 0,
  }));
}

function shadow(ctx, x, y, width, alpha) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1,.25);
  const shade = ctx.createRadialGradient(0,0,1,0,0,width);
  shade.addColorStop(0, 'rgba(11,16,10,'+alpha+')');
  shade.addColorStop(1, 'rgba(11,16,10,0)');
  oval(ctx,0,0,width,width,shade);
  ctx.restore();
}

function drawWalker(ctx, walker, t) {
  const { x,y,id,step,direction,fed } = walker;
  const scale = scaleAt(y);
  shadow(ctx,x,y,scale*10,.85);
  const blink = (t + id*1.67) % (4.7+id*.12) < .145;
  const hop = fed > 0 ? 2.5 * Math.sin(fed*Math.PI/.52) : 0;
  const chew = walker.meal?.bite > 0 ? Math.sin(walker.meal.bite*22)*.6 : 0;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y - scale*(19 + Math.abs(step)*.45 + hop)));
  ctx.scale(scale,scale);
  ctx.translate(-8,0);
  for (let row=0; row<sprite.length; row++) {
    for (let col=0;col<16;col++) {
      const key = sprite[row][col];
      if (!palette[key]) continue;
      let colour = palette[key];
      if (row>=7 && row<=9 && (key==='k'||key==='w')) {
        const pupil = col === (direction < 0 ? 4 : 5) || col === (direction < 0 ? 8 : 9);
        colour = blink ? (row===9 ? palette.o : palette.l)
          : pupil && row>7 ? palette.k : palette.w;
      }
      const top = row + (row<12 ? chew : row>=17 ? Math.min(0,col<8?step:-step) : 0);
      ctx.fillStyle = colour;
      ctx.fillRect(col,top,1.05,1.05);
      if (!palette[sprite[row-1]?.[col]]) {
        ctx.fillStyle='#fff5ce99';
        ctx.fillRect(col,top,1,.38);
      }
      if (!palette[sprite[row+1]?.[col]]) {
        ctx.fillStyle='#69381570';
        ctx.fillRect(col,top+.5,1,.5);
      }
    }
  }
  ctx.restore();
}

export function newApple(u,v,still) {
  const x = clamp(u*WIDTH,55,WIDTH-55);
  const y = clamp(v*HEIGHT, x<190 || x>1460 ? 730 : 675, HEIGHT-38);
  const height = clamp(y - v*HEIGHT, 315, y-102);
  const fallTime = Math.sqrt(2*height/2400);
  return {x,y,height,fallTime,age:still?1:0,owner:null,bite:0};
}

function drawFruit(ctx, sheet, fruit) {
  const {x,y,height,age,fallTime,bite,owner} = fruit;
  const elapsed = age - fallTime;
  const lift = clamp(bite/.32,0,1);
  const bounce = clamp(elapsed/.26,0,1);
  const altitude = elapsed < 0 ? height - 1200*age*age : 4*bounce*(1-bounce)*22;
  const size = scaleAt(y)*12;
  const frame = Math.min(3, Math.floor(bite/.28));
  const cell = sheet.naturalWidth/2;
  const holdX = x + (owner ? owner.x - x : 0)*lift*.78;
  if (!lift) shadow(ctx,x,y,size*.63,.85/(1+altitude/100));
  ctx.save();
  ctx.translate(holdX, y - altitude - size*(.39+.34*lift));
  ctx.rotate(elapsed<0 ? -.38 + .6*age/fallTime : .075*Math.sin(20*bite));
  ctx.drawImage(sheet, frame%2*cell, Math.floor(frame/2)*cell, cell, cell,
    -size/2, -size/2, size,size);
  ctx.restore();
}

function approach(w, target, travel) {
  const length = distance(w, target);
  if (length < 1) return true;
  const ratio = Math.min(1, travel/length);
  w.direction = Math.sign(target.x-w.x) || w.direction;
  w.x += (target.x-w.x)*ratio;
  w.y += (target.y-w.y)*ratio;
  w.path += ratio*length;
  w.step = Math.round(Math.sin(w.path/13));
  return ratio===1;
}

export function advance(walkers, fruit, dt, still) {
  for (const f of fruit) {
    f.age += dt;
    if (f.owner) continue;
    const free = walkers.filter(w => !w.meal);
    if (free.length) {
      const w = free.sort((a,b)=>distance(f,a)-distance(f,b))[0];
      f.owner=w;
      w.meal=f;
      w.side = f.x<130 ? 1 : f.x>WIDTH-130 ? -1 : Math.sign(w.x-f.x)||1;
      w.target=null;
    }
  }
  for (const w of walkers) {
    w.step = 0;
    w.fed = Math.max(0,w.fed-dt);
    const f = w.meal;
    if (f) {
      const target = {x:f.x+49*w.side,y:f.y-3};
      const here = approach(w,target,still?Infinity:dt*338);
      if (here) {
        w.direction = -w.side;
        w.step=0;
        if (f.age > f.fallTime+.34) f.bite += dt;
      }
      if (f.bite >= 1.1) {
        fruit.splice(fruit.indexOf(f),1);
        w.meal=null;
        w.fed=still?0:.52;
        w.wait=.85;
      }
    } else if (!still) {
      w.wait -= dt;
      if (w.wait>0) continue;
      w.target ??= {x:w.home.x+random(-97,97),y:w.home.y+random(-30,30)};
      if (approach(w,w.target,dt*(55+w.id*7))) {
        w.wait=random(1.2,3.8);
        w.target=null;
      }
    }
  }
}

export function drawCast(ctx, walkers, fruit, sheet, t) {
  // Paint from the back of the stage to the front, including airborne fruit.
  for (const item of [...walkers,...fruit].sort((a,b)=>a.y-b.y)) {
    if (item.home) drawWalker(ctx,item,t);
    else drawFruit(ctx,sheet,item);
  }
}
