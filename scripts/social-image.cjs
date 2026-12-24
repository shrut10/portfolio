const sharp = require('sharp');
const { readFile } = require('node:fs/promises');

// Inline the four poses so the SVG renderer can crop the first one.
async function render() {
  const template = await readFile('public/social-card.svg', 'utf8');
  const puppet = await sharp('public/art/nubia-mage.webp').png().toBuffer();
  const svg = template.replace('art/nubia-mage.webp', 'data:image/png;base64,' + puppet.toString('base64'));
  await sharp(Buffer.from(svg)).png().toFile('public/social-card.png');
  console.log('Updated public/social-card.png');
}

render().catch(error => { console.error(error); process.exitCode = 1; });
