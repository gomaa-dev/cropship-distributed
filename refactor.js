const fs = require('fs');
const path = require('path');

function processService(servicePath) {
    const srcDir = path.join(servicePath, 'src');
    if (!fs.existsSync(srcDir)) return;
    
    const enumPath = path.join(srcDir, 'domain', 'enums', 'prisma-enums');
    
    function walk(dir) {
        fs.readdirSync(dir).forEach(file => {
            const fullPath = path.join(dir, file);
            if (fs.statSync(fullPath).isDirectory()) {
                walk(fullPath);
            } else if (fullPath.endsWith('.ts')) {
                let content = fs.readFileSync(fullPath, 'utf8');
                
                // If it imports from prisma-enums
                if (content.includes('prisma-enums')) {
                    const relative = path.relative(path.dirname(fullPath), enumPath).replace(/\\/g, '/');
                    // Ensure it starts with ./ or ../
                    const importPath = relative.startsWith('.') ? relative : './' + relative;
                    
                    content = content.replace(/from\s+['"]@shared\/domain\/enums\/prisma-enums['"]/g, "from '" + importPath + "'");
                    content = content.replace(/from\s+['"]src\/shared\/domain\/enums\/prisma-enums['"]/g, "from '" + importPath + "'");
                    content = content.replace(/from\s+['"]\.\.\/\.\.\/domain\/enums\/prisma-enums['"]/g, "from '" + importPath + "'");
                    
                    fs.writeFileSync(fullPath, content);
                }
            }
        });
    }
    
    walk(srcDir);
}

const services = [
    "admin-service", "audit-service", "catalog-product-service",
    "customer-service", "logistics-service", "notification-service",
    "order-service", "payment-service", "promotion-service",
    "search-service", "supplier-service", "user-service"
];

const basePath = 'c:/CROPSHIP/cropship/microservices';
services.forEach(s => {
    processService(path.join(basePath, s));
});

console.log("Done updating enum imports.");
