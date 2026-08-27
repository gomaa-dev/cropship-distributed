const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const results = require('./audit-results.json');

// List all existing DTOs in shared/dtos
const sharedDtos = {};
const domains = fs.readdirSync(path.join(ROOT, 'shared', 'dtos'), { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name);

for (const domain of domains) {
  sharedDtos[domain] = [];
  function gather(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        gather(full);
      } else if (e.isFile() && e.name.endsWith('.ts') && e.name !== 'index.ts') {
        const content = fs.readFileSync(full, 'utf8');
        const matches = content.match(/export\s+class\s+([A-Za-z0-9_]+)/g);
        if (matches) {
          matches.forEach(m => {
            const className = m.replace(/export\s+class\s+/, '').trim();
            sharedDtos[domain].push(className);
          });
        }
      }
    }
  }
  gather(path.join(ROOT, 'shared', 'dtos', domain));
}

const detailedAudit = [];

for (const r of results) {
  // Guess domain from file path
  let domain = 'common';
  for (const d of domains) {
    if (r.file.includes(`${d}-service`) || (d === 'product' && r.file.includes('catalog-product-service'))) {
      domain = d;
      break;
    }
  }

  // Check if DTO exists
  const available = sharedDtos[domain] || [];
  const cleanParam = r.paramType.replace(/&.*/, '').trim();
  const dtoExists = available.includes(cleanParam) || available.some(dto => dto.toLowerCase().includes(r.method.toLowerCase()) || r.method.toLowerCase().includes(dto.toLowerCase().replace('dto', '')));

  detailedAudit.push({
    file: r.file,
    service: r.service || domain,
    domain,
    method: r.method,
    paramType: r.paramType,
    dtoExists: dtoExists ? 'Y' : 'N',
    usesToCommand: r.usesToCommand ? 'Y' : 'N',
    usesPlainToInstance: r.hasPlainToInstance ? 'Y' : 'N',
    unusedGuardOrImport: r.hasAuthGuard ? 'Y (AuthGuard)' : 'N',
  });
}

fs.writeFileSync(path.join(__dirname, 'audit-table.json'), JSON.stringify(detailedAudit, null, 2), 'utf8');
console.log('Audit table generated with', detailedAudit.length, 'entries.');
