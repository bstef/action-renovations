// Makes the small WebP copies the site serves. Run `npm run photos` after adding or replacing a JPEG in
// public/images/ or public/images/services/. For each x.jpg it writes x-800.webp and x-1600.webp.
import { readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.argv[2] ?? 'public/images';
const out = process.argv[3] ?? root;
const webp = { quality: 68, effort: 6 };

const photos = ['.', 'services'].flatMap((dir) =>
  readdirSync(path.join(root, dir))
    .filter((file) => file.endsWith('.jpg'))
    .map((file) => path.join(dir, file)),
);

const save = async (image, name) => {
  const { size } = await image.webp(webp).toFile(path.join(out, name));
  console.log(`${name}  ${Math.round(size / 1024)} KB`);
};

await Promise.all(
  photos.flatMap((photo) => {
    const source = path.join(root, photo);
    const name = photo.replace(/\.jpg$/, '');
    const jobs = [800, 1600].map((width) =>
      save(sharp(source).resize({ width, withoutEnlargement: true }), `${name}-${width}.webp`),
    );
    // The home banner is tall on phones, so they get an upright crop instead of the full wide photo.
    if (name === 'hero-banner') {
      jobs.push(save(sharp(source).resize({ width: 800, height: 1200, fit: 'cover' }), `${name}-phone.webp`));
    }
    return jobs;
  }),
);
