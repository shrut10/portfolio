const sharp = require('sharp');
const { readFile } = require('node:fs/promises');

// librsvg cannot read external images from a buffer. Embed the same static
// artwork used on the homepage when rendering the share preview.
async function render() {
  let template = await readFile('public/social-card.svg', 'utf8');
  for (const path of ['art/hills.webp', 'art/nubia-mage.webp']) {
    const image = await sharp('public/' + path).png().toBuffer();
    template = template.replace(path, 'data:image/png;base64,' + image.toString('base64'));
  }
  await sharp(Buffer.from(template)).png().toFile('public/social-card.png');
  console.log('Updated public/social-card.png');
}

render().catch(error => { console.error(error); process.exitCode = 1; });
