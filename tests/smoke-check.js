const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const required = ['<canvas', 'requestAnimationFrame', 'function reset', 'function win', 'function lose', 'THE QUIET ROSE', 'THE FRACTURED CATHEDRAL', 'ArrowLeft', 'Space'];
for (const token of required) assert.ok(html.includes(token), 'Missing game feature: ' + token);
assert.ok(html.includes('targets:[28,146,267]'), 'Level 1 targets missing');
assert.ok(html.includes('targets:[18,92,171,248,322]'), 'Level 2 targets missing');
console.log('Kaleido Polariscope smoke check passed.');