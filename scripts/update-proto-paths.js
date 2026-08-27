const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const services = [
  'auth-service',
  'user-service',
  'order-service',
  'catalog-product-service',
  'customer-service',
  'logistics-service',
  'notification-service',
  'payment-service',
  'promotion-service',
  'search-service',
  'supplier-service',
  'admin-service',
  'audit-service',
  'api-gateway'
];

function glob(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'shared/proto/generated') continue;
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
  let original = content;

  // Replace protoPath: join(...) patterns pointing to old proto files
  // e.g. protoPath: join(__dirname, '../proto/auth.proto') -> protoPath: join(process.cwd(), 'shared/proto/generated/auth.proto')
  content = content.replace(/protoPath:\s*join\([^)]+['"]\/?(?:(?:\.\.\/)+|api-gateway\/)?proto\/([a-zA-Z0-9_-]+\.proto)['"]\)/g,
    "protoPath: join(process.cwd(), 'shared/proto/generated/$1')"
  );

  // Also handle raw strings if any
  content = content.replace(/protoPath:\s*['"][^'"]*proto\/([a-zA-Z0-9_-]+\.proto)['"]/g,
    "protoPath: join(process.cwd(), 'shared/proto/generated/$1')"
  );

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated protoPath in: ${filePath}`);
  }
}

// Delete per-service proto directories
for (const s of services) {
  const p = path.join(ROOT, s, 'proto');
  if (fs.existsSync(p)) {
    fs.rmSync(p, { recursive: true, force: true });
    console.log(`Deleted stub proto directory: ${p}`);
  }
}

console.log('Proto path updates and cleanup complete.');
