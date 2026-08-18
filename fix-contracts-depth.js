const fs = require('fs');
const files = [
    'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence/repositories/config.repository.ts',
    'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence/repositories/config-read.repository.ts'
];

for (const file of files) {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf-8');
        content = content.replace(/['"]\.\.\/\.\.\/domain\/contracts\//g, "'../../../domain/contracts/");
        fs.writeFileSync(file, content);
    }
}
console.log("Fixed contracts import depths");
