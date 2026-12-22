const fs = require('node:fs');
const path = require('node:path');
const timeline = fs.readFileSync(path.resolve(__dirname, '../../videos/02_wombat_v1/timeline.ts'), 'utf8');
if (/PROVISIONAL PREVISUALIZATION|placeholder|not a publishable/i.test(timeline)) {
  console.error('Production render blocked: replace provisional timeline with approved narration and word timings.');
  process.exit(1);
}
console.log('Timeline is not marked provisional; verify audio and captions separately.');
