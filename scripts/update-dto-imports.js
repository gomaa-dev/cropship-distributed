const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const serviceMap = [
  { service: 'auth-service', domain: 'auth' },
  { service: 'user-service', domain: 'user' },
  { service: 'order-service', domain: 'order' },
  { service: 'catalog-product-service', domain: 'product' },
  { service: 'customer-service', domain: 'customer' },
  { service: 'logistics-service', domain: 'logistics' },
  { service: 'notification-service', domain: 'notification' },
  { service: 'payment-service', domain: 'payment' },
  { service: 'promotion-service', domain: 'promotion' },
  { service: 'search-service', domain: 'search' },
  { service: 'supplier-service', domain: 'supplier' },
  { service: 'admin-service', domain: 'admin' },
  { service: 'audit-service', domain: 'audit' },
];

function glob(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'shared') continue;
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(glob(full));
    } else if (file.endsWith('.ts')) {
      results.push(full);
    }
  }
  return results;
}

const allTsFiles = glob(ROOT);

for (const filePath of allTsFiles) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Determine current service domain if file belongs to a service
  const matchedService = serviceMap.find(s => filePath.includes(path.sep + s.service + path.sep));
  const currentDomain = matchedService ? matchedService.domain : null;

  if (currentDomain) {
    // Replace relative imports to dtos within the service
    // e.g. from '../dtos' -> from '@shared/dtos/domain'
    content = content.replace(/from\s+['"](?:\.\.\/)+dtos(?:\/index)?['"]/g, `from '@shared/dtos/${currentDomain}'`);
    content = content.replace(/from\s+['"]\.\/dtos(?:\/index)?['"]/g, `from '@shared/dtos/${currentDomain}'`);
    content = content.replace(/from\s+['"](?:\.\.\/)+dtos\/([^'"]+)['"]/g, `from '@shared/dtos/${currentDomain}/$1'`);
    content = content.replace(/from\s+['"]\.\/dtos\/([^'"]+)['"]/g, `from '@shared/dtos/${currentDomain}/$1'`);
  }

  // Handle cross-service or gateway imports
  for (const { service, domain } of serviceMap) {
    const reg = new RegExp(`from\\s+['"][^'"]*${service}[^'"]*dtos(?:\\/([^'"]+))?['"]`, 'g');
    content = content.replace(reg, (match, subPath) => {
      return subPath ? `from '@shared/dtos/${domain}/${subPath}'` : `from '@shared/dtos/${domain}'`;
    });
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated imports in: ${filePath}`);
  }
}

// Delete redundant per-service dtos folders
for (const { service } of serviceMap) {
  const p = path.join(ROOT, service, 'src', 'api', 'dtos');
  if (fs.existsSync(p)) {
    fs.rmSync(p, { recursive: true, force: true });
    console.log(`Deleted redundant folder: ${p}`);
  }
}
console.log('DTO import update and cleanup complete.');
