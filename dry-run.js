const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('tsc-errors2.log', 'utf-8');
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

// Build a file index for each service
const serviceFiles = {};

function walkSync(dir, fileList, baseDir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === 'dist') continue;
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walkSync(filePath, fileList, baseDir);
    } else if (file.endsWith('.ts')) {
      fileList.push(filePath);
    }
  }
}

// Find unique services
const services = [...new Set(missingModules.map(m => m.service))];
for (const s of services) {
  if (fs.existsSync(s)) {
    serviceFiles[s] = [];
    walkSync(s, serviceFiles[s], s);
  }
}

const resolutions = [];
const unresolved = [];

for (const m of missingModules) {
  // If the import path is an alias (e.g., @shared, @product), skip auto-resolve by relative path
  if (m.modulePath.startsWith('@')) {
    unresolved.push({ ...m, reason: 'Is alias' });
    continue;
  }

  // Some modules are missing index.ts or similar
  let moduleName = path.basename(m.modulePath);
  
  if (!serviceFiles[m.service]) {
    unresolved.push({ ...m, reason: 'Service directory not found' });
    continue;
  }

  // Find files in the same service that match the module name
  const matches = serviceFiles[m.service].filter(f => {
    const fBase = path.basename(f, '.ts');
    return fBase === moduleName || f.endsWith(moduleName + '/index.ts') || f.endsWith(moduleName + '\\index.ts');
  });

  if (matches.length === 1) {
    const sourceDir = path.dirname(m.sourceFile);
    let relative = path.relative(sourceDir, matches[0]).replace(/\\/g, '/');
    // Remove .ts extension
    relative = relative.replace(/\.ts$/, '');
    if (relative.endsWith('/index')) {
        relative = relative.replace(/\/index$/, '');
    }
    // Ensure it starts with ./ or ../
    if (!relative.startsWith('.')) {
      relative = './' + relative;
    }
    
    resolutions.push({
      file: m.sourceFile,
      oldPath: m.modulePath,
      newPath: relative
    });
  } else if (matches.length > 1) {
    unresolved.push({ ...m, reason: `Multiple matches (${matches.length})` });
  } else {
    unresolved.push({ ...m, reason: 'No matches found' });
  }
}

// De-duplicate resolutions
const uniqueResolutions = [];
const seen = new Set();
for (const r of resolutions) {
  const key = `${r.file}|${r.oldPath}|${r.newPath}`;
  if (!seen.has(key)) {
    seen.add(key);
    uniqueResolutions.push(r);
  }
}

console.log(`\n=== PROPOSED RESOLUTIONS (${uniqueResolutions.length}) ===\n`);
for (const r of uniqueResolutions) {
  console.log(`File: ${r.file}\n  Fix: '${r.oldPath}' -> '${r.newPath}'\n`);
}

console.log(`\n=== UNRESOLVED (${unresolved.length} occurrences) ===\n`);
const unresGroups = {};
for (const u of unresolved) {
  const k = `'${u.modulePath}' in ${u.service} (${u.reason})`;
  unresGroups[k] = (unresGroups[k] || 0) + 1;
}
for (const [k, v] of Object.entries(unresGroups)) {
  console.log(`${k} - ${v} occurrences`);
}
