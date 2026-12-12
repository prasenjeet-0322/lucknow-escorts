import { readdirSync, unlinkSync, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const IMAGES_DIR = join(process.cwd(), 'public', 'images');
const SOURCE_EXTS = new Set(['.jpg', '.jpeg', '.png']);

const files = readdirSync(IMAGES_DIR);
let converted = 0;

for (const file of files) {
  const ext = extname(file).toLowerCase();
  if (!SOURCE_EXTS.has(ext)) continue;

  const inputPath = join(IMAGES_DIR, file);
  const outputPath = join(IMAGES_DIR, `${basename(file, extname(file))}.webp`);

  const beforeSize = statSync(inputPath).size;
  await sharp(inputPath)
    .resize({ width: 600, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(outputPath);

  const afterSize = statSync(outputPath).size;
  unlinkSync(inputPath);
  converted += 1;

  console.log(
    `Converted ${file} -> ${basename(outputPath)} (${Math.round(beforeSize / 1024)}KB -> ${Math.round(afterSize / 1024)}KB)`
  );
}

if (converted === 0) {
  console.log('No JPG/PNG files found to convert in public/images.');
}
