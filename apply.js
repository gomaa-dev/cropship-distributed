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

const serviceFiles = {};
function walkSync(dir, fileList, baseDir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === 'dist') continue;
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      walkSync(filePath, fileList, baseDir);
    } else if (file.endsWith('.ts')) {
      fileList.push(filePath);
    }
  }
}

const services = [...new Set(missingModules.map(m => m.service))];
for (const s of services) {
  if (fs.existsSync(s)) {
    serviceFiles[s] = [];
    walkSync(s, serviceFiles[s], s);
  }
}

const fileEdits = {};

for (const m of missingModules) {
  if (m.modulePath.startsWith('@')) continue;
  let moduleName = path.basename(m.modulePath);
  if (!serviceFiles[m.service]) continue;

  const matches = serviceFiles[m.service].filter(f => {
    const fBase = path.basename(f, '.ts');
    return fBase === moduleName || f.endsWith(moduleName + '/index.ts') || f.endsWith(moduleName + '\\index.ts');
  });

  if (matches.length === 1) {
    const sourceDir = path.dirname(m.sourceFile);
    let relative = path.relative(sourceDir, matches[0]).replace(/\\/g, '/');
    relative = relative.replace(/\.ts$/, '');
    if (relative.endsWith('/index')) relative = relative.replace(/\/index$/, '');
    if (!relative.startsWith('.')) relative = './' + relative;
    
    if (!fileEdits[m.sourceFile]) fileEdits[m.sourceFile] = {};
    fileEdits[m.sourceFile][m.modulePath] = relative;
  }
}

let count = 0;
for (const file of Object.keys(fileEdits)) {
  const replacements = fileEdits[file];
  if (fs.existsSync(file)) {
    let text = fs.readFileSync(file, 'utf-8');
    for (const oldPath of Object.keys(replacements)) {
      const newPath = replacements[oldPath];
      // safe replace of the import path
      text = text.replace(new RegExp(`from\\s+['"]` + oldPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + `['"]`, 'g'), `from '` + newPath + `'`);
    }
    fs.writeFileSync(file, text);
    count++;
  }
}
console.log('Applied fixes to ' + count + ' files.');
