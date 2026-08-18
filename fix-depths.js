const fs = require('fs');
const path = require('path');

const files = [
    'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence/repositories/config.repository.ts',
    'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence/mappers/system-config-persistence.mapper.ts',
    'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence/mappers/system-config-persistence.strategy.ts'
];

for (const filePath of files) {
    if (!fs.existsSync(filePath)) continue;
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(/['"]\.\.\/\.\.\/domain\/models\/([^'"]+)['"]/g, "'../../../domain/aggregates/$1'");
    content = content.replace(/['"]\.\.\/\.\.\/domain\/types\/([^'"]+)['"]/g, "'../../../domain/types/$1'");
    fs.writeFileSync(filePath, content);
}
console.log("Fixed relative depths");
