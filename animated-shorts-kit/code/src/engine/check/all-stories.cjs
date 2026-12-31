#!/usr/bin/env node
// Run type and scene gates for every production story, not only the current feature.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..', '..', 'videos');
const typecheckOnly = process.argv.includes('--typecheck-only');
const stories = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => fs.existsSync(path.join(root, name, 'script.txt')))
  .sort();

if (stories.length === 0) {
  console.error('No production story folders with script.txt were found.');
  process.exit(1);
}

for (const story of stories) {
  const config = path.join('src', 'videos', story, 'tsconfig.json');
  if (!fs.existsSync(config)) {
    console.error('Missing story TypeScript config:', config);
    process.exit(1);
  }
  console.log('\n=== STORY TYPECHECK:', story, '===');
  let result = spawnSync('npx', ['tsc', '--noEmit', '-p', config], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);

  if (!typecheckOnly) {
    console.log('\n=== STORY SCENE GATES:', story, '===');
    result = spawnSync('npx', ['tsx', '--tsconfig', config, 'src/engine/check/gates.ts'], { stdio: 'inherit' });
    if (result.status !== 0) process.exit(result.status || 1);
  }
}
console.log('\nALL PRODUCTION STORY GATES: PASS');
