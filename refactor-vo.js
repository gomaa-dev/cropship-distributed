const fs = require('fs');
const path = require('path');

const voMapping = {
    'address-id.vo.ts': 'customer-service',
    'admin-id.vo.ts': 'admin-service',
    'cart-id.vo.ts': 'order-service',
    'cart-item-id.vo.ts': 'order-service',
    'category-id.vo.ts': 'catalog-product-service',
    'customer-id.vo.ts': 'customer-service',
    'delivery-id.vo.ts': 'logistics-service',
    'driver-id.vo.ts': 'logistics-service',
    'geo-coordinate.vo.ts': 'logistics-service',
    'order-id.vo.ts': 'order-service',
    'payment-id.vo.ts': 'payment-service',
    'product-id.vo.ts': 'catalog-product-service',
    'promo-code-id.vo.ts': 'promotion-service',
    'refund-request-id.vo.ts': 'order-service',
    'slug.vo.ts': 'catalog-product-service',
    'subscription-plan-id.vo.ts': 'supplier-service',
    'supplier-id.vo.ts': 'supplier-service',
    'transaction-id.vo.ts': 'payment-service',
    'user-id.vo.ts': 'user-service',
    'money.vo.ts': null
};

const basePath = 'c:/CROPSHIP/cropship/microservices';
const sharedVoDir = path.join(basePath, 'shared', 'domain', 'value-object');

// 1. Move VOs
for (const [voFile, serviceName] of Object.entries(voMapping)) {
    if (!serviceName) continue;
    const sourcePath = path.join(sharedVoDir, voFile);
    if (fs.existsSync(sourcePath)) {
        const targetDir = path.join(basePath, serviceName, 'src', 'domain', 'value-objects');
        if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
        
        const targetPath = path.join(targetDir, voFile);
        fs.copyFileSync(sourcePath, targetPath);
        console.log('Copied ' + voFile + ' to ' + serviceName);
    }
}

// 2. Update imports across all files in all services (and shared)
function processService(servicePath) {
    const srcDir = path.join(servicePath, 'src');
    if (!fs.existsSync(srcDir)) return;
    
    function walk(dir) {
        fs.readdirSync(dir).forEach(file => {
            const fullPath = path.join(dir, file);
            if (fs.statSync(fullPath).isDirectory()) {
                walk(fullPath);
            } else if (fullPath.endsWith('.ts')) {
                let content = fs.readFileSync(fullPath, 'utf8');
                let changed = false;
                
                for (const [voFile, serviceName] of Object.entries(voMapping)) {
                    if (!serviceName) continue;
                    
                    const voNameNoExt = voFile.replace('.ts', '');
                    const aliasPrefix = '@' + serviceName.replace('-service', '');
                    const newImportPath = aliasPrefix + '/domain/value-objects/' + voNameNoExt;
                    
                    // Replace @shared imports
                    const regex1 = new RegExp('[\'"]@shared/domain/value-object/' + voNameNoExt + '[\'"]', 'g');
                    if (regex1.test(content)) {
                        content = content.replace(regex1, "'" + newImportPath + "'");
                        changed = true;
                    }
                    
                    // Replace relative imports
                    const regex2 = new RegExp('[\'"].*domain/value-object/' + voNameNoExt + '[\'"]', 'g');
                    const match = content.match(regex2);
                    if (match && !match[0].includes('@shared') && !match[0].includes(aliasPrefix)) {
                        content = content.replace(regex2, "'" + newImportPath + "'");
                        changed = true;
                    }
                }
                
                if (changed) {
                    fs.writeFileSync(fullPath, content);
                }
            }
        });
    }
    
    walk(srcDir);
}

const allDirs = [
    "admin-service", "audit-service", "catalog-product-service",
    "customer-service", "logistics-service", "notification-service",
    "order-service", "payment-service", "promotion-service",
    "search-service", "supplier-service", "user-service", "shared"
];

allDirs.forEach(s => {
    processService(path.join(basePath, s));
});

console.log("Done updating VO imports.");
