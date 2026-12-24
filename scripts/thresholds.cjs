// Run with the local path to IntentLab's public web/trial-explorer.json.
// Store only counts, with no dependency on a live API or individual trial IDs.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {model, trials} = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
assert.equal(model, 'compact_eeg');
assert.equal(new Set(trials.map(t => t.id)).size, 945);
assert.equal(trials.length, 945);
const people = [...new Set(trials.map(t => t.id.slice(0,4)))].sort();
assert.equal(people.length, 21);
const rows = people.map(id => trials.filter(t => t.id.startsWith(id)));
assert(rows.every(r => r.length === 45));
const result = {};
for (let threshold = 50; threshold <= 95; threshold += 2.5) {
  result[threshold] = rows.map(row => {
    const counts = [0, 0];
    for (const {label, right_probability: p} of row) {
      assert([0,1].includes(label) && Number.isFinite(p) && p >= 0 && p <= 1);
      if (Math.max(p, 1-p) >= threshold/100) counts[Number(Number(p >= .5) !== label)]++;
    }
    return counts;
  });
}
for (const [t, hit, miss, people] of [[60,141,41,16],[75,24,3,4]]) {
  assert.equal(result[t].reduce((count,[x])=>count+x,0),hit);
  assert.equal(result[t].reduce((count,[,x])=>count+x,0),miss);
  assert.equal(result[t].filter(([a,b])=>a+b).length,people);
}
fs.writeFileSync('content/thresholds.json', JSON.stringify(result)+'\n');
