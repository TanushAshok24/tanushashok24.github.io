import fs from 'node:fs';
import path from 'node:path';

/** All files under `dir` (recursive) whose extension is in `exts`. */
export function walk(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((d) => d.isFile() && exts.includes(path.extname(d.name).toLowerCase()))
    .map((d) => path.join(d.parentPath ?? d.path, d.name));
}
