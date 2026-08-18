const fs = require('fs');
const content = fs.readFileSync('tsc-errors.log', 'utf-8');
const lines = content.split('\n');

const serviceCount = {};
const codeCount = {};
let total = 0;

for (const line of lines) {
  const match = line.match(/^([a-zA-Z0-9_-]+)\/.*error (TS\d+):/);
  if (match) {
    const service = match[1];
    const code = match[2];
    total++;
    serviceCount[service] = (serviceCount[service] || 0) + 1;
    codeCount[code] = (codeCount[code] || 0) + 1;
  }
}

let out = ## TSC Error Analysis (Total: )\n\n### By Service\n;
Object.entries(serviceCount)
  .sort((a, b) => b[1] - a[1])
  .forEach(([s, c]) => out += - ****: \n);

out += \n### By Error Code\n;
Object.entries(codeCount)
  .sort((a, b) => b[1] - a[1])
  .forEach(([code, c]) => out += - ****: \n);

fs.writeFileSync('tsc-analysis.md', out);
console.log(out);
