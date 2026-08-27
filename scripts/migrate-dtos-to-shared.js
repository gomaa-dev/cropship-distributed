const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SHARED_DTOS = path.join(ROOT, 'shared', 'dtos');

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

function copyDirRecursive(src, dest, domain) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath, domain);
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      let content = fs.readFileSync(srcPath, 'utf8');

      // Normalize import paths
      content = content.replace(/from\s+['"]src\/shared\//g, "from '@shared/");
      content = content.replace(/from\s+['"]\.\.\/\.\.\/\.\.\/domain\/enums\/prisma-enums['"]/g, "from '@shared/domain/enums/prisma-enums'");
      content = content.replace(/from\s+['"]\.\.\/\.\.\/domain\/enums\/prisma-enums['"]/g, "from '@shared/domain/enums/prisma-enums'");
      content = content.replace(/from\s+['"]\.\.\/domain\/enums\/prisma-enums['"]/g, "from '@shared/domain/enums/prisma-enums'");
      
      // Fix relative imports pointing outside DTOs to module path aliases
      content = content.replace(/from\s+['"]\.\.\/\.\.\/\.\.\/domain\//g, `from '@modules/${domain}/domain/`);
      content = content.replace(/from\s+['"]\.\.\/\.\.\/domain\//g, `from '@modules/${domain}/domain/`);
      content = content.replace(/from\s+['"]\.\.\/\.\.\/\.\.\/application\//g, `from '@modules/${domain}/application/`);
      content = content.replace(/from\s+['"]\.\.\/\.\.\/application\//g, `from '@modules/${domain}/application/`);
      content = content.replace(/from\s+['"]\.\.\/\.\.\/\.\.\/infrastructure\//g, `from '@modules/${domain}/infrastructure/`);

      fs.writeFileSync(destPath, content, 'utf8');
      console.log(`Copied: ${srcPath} -> ${destPath}`);
    }
  }
}

if (!fs.existsSync(SHARED_DTOS)) {
  fs.mkdirSync(SHARED_DTOS, { recursive: true });
}

// 1. Copy DTOs
for (const { service, domain } of serviceMap) {
  const src = path.join(ROOT, service, 'src', 'api', 'dtos');
  const dest = path.join(SHARED_DTOS, domain);
  if (fs.existsSync(src)) {
    copyDirRecursive(src, dest, domain);
  }
}

// 2. Generate index.ts in each domain folder
for (const { domain } of serviceMap) {
  const domainPath = path.join(SHARED_DTOS, domain);
  if (!fs.existsSync(domainPath)) continue;

  const exportStatements = [];
  function gatherExports(dir, relPrefix = '') {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
      if (item.isDirectory()) {
        gatherExports(path.join(dir, item.name), `${relPrefix}${item.name}/`);
      } else if (item.isFile() && item.name.endsWith('.ts') && item.name !== 'index.ts') {
        const baseName = item.name.replace(/\.ts$/, '');
        exportStatements.push(`export * from './${relPrefix}${baseName}';`);
      }
    }
  }

  gatherExports(domainPath);
  const indexContent = `// Auto-generated exports for ${domain} DTOs\n` + exportStatements.join('\n') + '\n';
  fs.writeFileSync(path.join(domainPath, 'index.ts'), indexContent, 'utf8');
  console.log(`Generated barrel for ${domain}: ${domainPath}/index.ts`);
}

// 3. Generate root index.ts for shared/dtos
const rootExports = serviceMap
  .filter(({ domain }) => fs.existsSync(path.join(SHARED_DTOS, domain)))
  .map(({ domain }) => `export * as ${domain}Dtos from './${domain}';\nexport * from './${domain}';`)
  .join('\n\n');

fs.writeFileSync(path.join(SHARED_DTOS, 'index.ts'), `// Canonical Shared DTOs Package\n${rootExports}\n`, 'utf8');
console.log('Generated root barrel: shared/dtos/index.ts');
