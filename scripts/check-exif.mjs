#!/usr/bin/env node
/**
 * Fails if any image in the repo's image folders still carries EXIF, GPS,
 * IPTC, or XMP metadata. Strip before committing, e.g.:
 *   exiftool -all= -overwrite_original src/assets/photos/*.jpg
 */
import path from 'node:path';
import exifr from 'exifr';
import { walk } from './lib.mjs';

const DIRS = ['src/assets', 'public'];
const EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.heic', '.heif', '.avif'];
const files = DIRS.flatMap((d) => walk(path.resolve(d), EXTS));

const dirty = [];
for (const file of files) {
  let tags;
  try {
    tags = await exifr.parse(file, { tiff: true, exif: true, gps: true, iptc: true, xmp: true, icc: false, ihdr: false, jfif: false });
  } catch (err) {
    dirty.push(`${path.relative(process.cwd(), file)}: could not read metadata (${err.message})`);
    continue;
  }
  if (tags && Object.keys(tags).length > 0) {
    const gps = 'latitude' in tags || 'GPSLatitude' in tags ? ' including GPS' : '';
    dirty.push(`${path.relative(process.cwd(), file)}: ${Object.keys(tags).length} metadata tag(s)${gps}`);
  }
}

if (dirty.length) {
  console.error(`check-exif: ${dirty.length} image(s) still have metadata:\n  ${dirty.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-exif: ${files.length} image(s), no metadata`);
