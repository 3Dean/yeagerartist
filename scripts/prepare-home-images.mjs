// Responsive derivatives of existing work; original files stay intact.
import fs from 'node:fs/promises';
import sharp from 'sharp';

const sources = {
  perrier: 'perrier-1.jpg', cigna: 'cigna-broker-site-1.jpg',
  sanpellegrino: 'sanpellegrino-1.jpg', reel: 'demo-reel-1.jpg',
  beiersdorf: 'beiersdorf-video-1.jpg', starter: 'starterbooth_front.jpg',
  gallery: 'env-project-17.jpg', booth: 'boothoctober-1.jpg',
};
await fs.mkdir('public/images/home', { recursive: true });
for (const [name, filename] of Object.entries(sources)) {
  const source = `public/images/projects/${filename}`;
  for (const width of [480, 960]) {
    await sharp(source).resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 }).toFile(`public/images/home/${name}-${width}.webp`);
  }
}
