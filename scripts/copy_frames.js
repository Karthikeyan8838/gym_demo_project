const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/images/primo-strength');

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

for (let i = 1; i <= 50; i++) {
  const pad = String(i).padStart(3, '0');
  const src = path.join(dir, `ezgif-frame-${pad}.jpg`);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(dir, `${i}.webp`));
    fs.copyFileSync(src, path.join(dir, `${i}.jpg`));
  }
}

console.log('Frames successfully copied as 1.webp, 1.jpg, etc.');
