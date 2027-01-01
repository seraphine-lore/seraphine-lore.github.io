import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { publishAliases } from '../scripts/osint-images.mjs';
import aliases from '../scripts/osint-image-paths.json' with { type: 'json' };

test('date-first OSINT images preserve the bytes at every previous Pages URL', t => {
  const root = mkdtempSync(join(tmpdir(), 'osint-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [previous, { to }] of Object.entries(aliases)) {
    assert.equal(dirname(previous), dirname(to));
    assert.equal(extname(previous), extname(to));
    assert.match(to, /\/\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.[a-z]+$/);
    assert.ok(!existsSync(join('public/OSINT', previous)));
    cpSync(join('public/OSINT', to), join(root, to));
  }
  publishAliases(root);
  for (const [previous, { to }] of Object.entries(aliases)) {
    assert.ok(readFileSync(join(root, previous)).equals(readFileSync(join(root, to))), previous);
  }
});
