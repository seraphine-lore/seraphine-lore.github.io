import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = p => readFileSync(new URL('../'+p,import.meta.url));
test('18 December Lighthouse retest retains dated PNG, provenance and achievement links',()=>{
 const bytes=read('public/OSINT/achievements/2026-12-18-seraphine-lore-lighthouse-mobile-overview.png');
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(bytes.readUInt32BE(16),709);
 assert.equal(bytes.readUInt32BE(20),1536);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'7501bde4a3db4d2709a3a17b663d37eace616fe35956887ff20c18b370d0cdb5');
 const record=JSON.parse(read('public/OSINT/achievements/2026-12-18-lighthouse-provenance.json'));
 assert.deepEqual(record.scores,{performance:100,accessibility:100,bestPractices:100,seo:100,agenticBrowsing:'2/2'});
 assert.equal(record.captures[0].pngSha256,'7501bde4a3db4d2709a3a17b663d37eace616fe35956887ff20c18b370d0cdb5');
 assert.ok(read('src/pages/achievement-lighthouse-2026-12-15.astro').toString().includes('/OSINT/achievements/2026-12-18-seraphine-lore-lighthouse-mobile-overview.png'));
 assert.ok(read('src/pages/achievements.astro').toString().includes('/achievement-lighthouse-2026-12-15/#2026-12-18-mobile-retest'));
});
