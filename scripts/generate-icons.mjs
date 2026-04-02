// Simple script to create placeholder PNG icons
// In production, replace with actual icon files

import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

// Create a minimal valid 1x1 PNG as placeholder
// Real icons should be proper 192x192 and 512x512 PNG files
const PNG_1x1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

const dir = join(process.cwd(), 'public', 'icons');
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'icon-192.png'), PNG_1x1);
writeFileSync(join(dir, 'icon-512.png'), PNG_1x1);
console.log(
  'Placeholder icons created. Replace with real icons for production.',
);
