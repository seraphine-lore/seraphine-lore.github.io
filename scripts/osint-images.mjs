import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import aliases from './osint-image-paths.json' with { type: 'json' };

// Keep historic Pages URLs usable without tracking a second set of screenshots.
export function publishAliases(root) {
  for (const [previous, { to, sha256 }] of Object.entries(aliases)) {
    const bytes = readFileSync(join(root, to));
    if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
      throw new Error('Unexpected evidence digest for ' + to);
    }
    const target = join(root, previous);
    if (existsSync(target)) {
      if (!readFileSync(target).equals(bytes)) throw new Error('Image path collision at ' + previous);
      continue;
    }
    writeFileSync(target, bytes, { flag: 'wx' });
  }
}

if (import.meta.main) publishAliases('dist/OSINT');
