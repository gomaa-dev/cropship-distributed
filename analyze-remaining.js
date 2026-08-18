const fs = require('fs');
const path = require('path');
const content = fs.readFileSync('tsc-errors3.log', 'utf-8');
const lines = content.split('\n');

const missingModules = [];
for (const line of lines) {
  const match = line.match(/^([a-zA-Z0-9_-]+)\/(.*?\.ts)\(\d+,\d+\): error TS2307: Cannot find module '([^']+)'/);
  if (match) {
    missingModules.push({
      service: match[1],
      sourceFile: path.join(match[1], match[2]),
      modulePath: match[3]
    });
  }
}

const allFiles = [];
function walkSync(dir, fileList) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === 'dist' || file.startsWith('.')) continue;
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      walkSync(filePath, fileList);
    } else if (file.endsWith('.ts')) {
      fileList.push(filePath);
    }
  }
}

// Find all .ts files in the microservices repo
walkSync('.', allFiles);

const serviceFiles = {};
for (const f of allFiles) {
  const service = f.split(path.sep)[0];
  if (!serviceFiles[service]) serviceFiles[service] = [];
  serviceFiles[service].push(f);
}

const unresolved = [];

for (const m of missingModules) {
  if (m.modulePath.startsWith('@')) continue;
  let moduleName = path.basename(m.modulePath);
  
  if (!serviceFiles[m.service]) continue;

  const matchesSameService = serviceFiles[m.service].filter(f => {
    const fBase = path.basename(f, '.ts');
    return fBase === moduleName || f.endsWith(moduleName + '/index.ts') || f.endsWith(moduleName + '\\index.ts');
  });

  if (matchesSameService.length === 0) {
    // Search the whole repo
    const matchesAnywhere = allFiles.filter(f => {
      const fBase = path.basename(f, '.ts');
      return fBase === moduleName || f.endsWith(moduleName + '/index.ts') || f.endsWith(moduleName + '\\index.ts');
    });
    
    unresolved.push({
      ...m,
      type: 'ZERO_MATCHES',
      crossServiceMatches: matchesAnywhere
    });
  } else if (matchesSameService.length > 1) {
    unresolved.push({
      ...m,
      type: 'MULTIPLE_MATCHES',
      matches: matchesSameService
    });
  }
}

// De-duplicate reporting
const zeroMatches = new Map();
const multiMatches = new Map();

for (const u of unresolved) {
  const key = `${u.sourceFile} -> ${u.modulePath}`;
  if (u.type === 'ZERO_MATCHES') {
    zeroMatches.set(key, u);
  } else if (u.type === 'MULTIPLE_MATCHES') {
    multiMatches.set(key, u);
  }
}

console.log('\n=== BUCKET 1: 0 MATCHES IN SAME SERVICE ===\n');
for (const u of zeroMatches.values()) {
  console.log(`Source: ${u.sourceFile}`);
  console.log(`Missing: ${u.modulePath}`);
  if (u.crossServiceMatches.length > 0) {
    console.log(`  Found in other services: \n    - ${u.crossServiceMatches.join('\n    - ')}`);
  } else {
    console.log(`  Not found ANYWHERE in repo.`);
  }
  console.log('');
}

console.log('\n=== BUCKET 2: MULTIPLE MATCHES IN SAME SERVICE ===\n');
for (const u of multiMatches.values()) {
  console.log(`Source: ${u.sourceFile}`);
  console.log(`Missing: ${u.modulePath}`);
  console.log(`  Matches: \n    - ${u.matches.join('\n    - ')}`);
  console.log('');
}
