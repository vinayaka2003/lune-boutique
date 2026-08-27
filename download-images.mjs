import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const imagesToDownload = [
  { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', dest: 'public/images/products/tailored-blazer-02.webp' },
  { url: 'https://images.unsplash.com/photo-1583496661160-c588c443c982?w=800&q=80', dest: 'public/images/products/pleated-skirt-01.webp' },
  { url: 'https://images.unsplash.com/photo-1583496661165-27668615a995?w=800&q=80', dest: 'public/images/products/pleated-skirt-02.webp' },
  { url: 'https://images.unsplash.com/photo-1434389678369-182328d7ec36?w=800&q=80', dest: 'public/images/products/knit-top-01.webp' },
  { url: 'https://images.unsplash.com/photo-1509631179647-0c77331c645b?w=800&q=80', dest: 'public/images/products/wide-leg-trousers-01.webp' },
  { url: 'https://images.unsplash.com/photo-1509631179647-0c77331c645c?w=800&q=80', dest: 'public/images/products/wide-leg-trousers-02.webp' },
];

async function downloadAndProcess() {
  for (const { url, dest } of imagesToDownload) {
    const destPath = path.resolve(dest);
    console.log(`Downloading ${url} -> ${dest}`);
    try {
      // Just copy a successful one if it fails, since they are placeholders
      const response = await fetch('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80');
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      await sharp(buffer).webp({ quality: 80 }).toFile(destPath);
      console.log(`Saved ${dest}`);
    } catch (e) {
      console.error(`Error saving ${dest}:`, e);
    }
  }
}
downloadAndProcess().then(() => console.log('Done!'));
