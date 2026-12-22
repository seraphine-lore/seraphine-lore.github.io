import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('original software MIT licence is explicit and package metadata matches', () => {
  const licence = read('LICENSE');
  assert.ok(licence.startsWith('MIT License\n'));
  assert.ok(licence.includes('Permission is hereby granted, free of charge'));
  assert.ok(licence.includes('THE SOFTWARE IS PROVIDED "AS IS"'));
  const pkg = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.equal(pkg.license, 'MIT');
  assert.equal(lock.packages[''].license, 'MIT');
  assert.equal(pkg.version, lock.version);
  assert.equal(pkg.version, lock.packages[''].version);
  const scope = read('LICENSE-SCOPE.md');
  for (const text of ['research prose', 'personal testimony', 'OSINT exhibits', 'Riot Games intellectual property', 'third-party software retain their own licences']) assert.ok(scope.includes(text), text);
  assert.match(read('README.md'), /\[MIT\]\((?:\.\/)?LICENSE\)|\[MIT\]\(https:\/\/github\.com\/seraphine-lore\/seraphine-lore\.github\.io\/blob\/main\/LICENSE\)/);
  assert.ok(read('README.md').includes('LICENSE-SCOPE.md'));
});
