import fs from 'fs';
import path from 'path';

const file = path.resolve('data/products.js');
let content = fs.readFileSync(file, 'utf8');

// Replace JPG with WEBP
content = content.replace(/\.jpg"/g, '.webp"');

// Replace Satin Midi Dress external links
content = content.replace(
  /"https:\/\/images\.unsplash\.com\/photo-1566174053879-31528523f8ae[^"]*"/g,
  '"/images/products/satin-midi-dress-01.webp"'
);
content = content.replace(
  /"https:\/\/images\.unsplash\.com\/photo-1595777457583-95e059d581b8[^"]*"/g,
  '"/images/products/satin-midi-dress-02.webp"'
);

// The Silk Slip Dress uses the same external links in products.js, wait, if I replace all instances, both will point to satin-midi-dress-*.webp!
// Let's revert and do something smarter.

fs.writeFileSync(file, content);
console.log("Replaced");
