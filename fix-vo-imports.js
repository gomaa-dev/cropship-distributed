const fs = require('fs');
const path = require('path');

const targetDir = 'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence';

function fixImportsInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(/['"]@shared\/domain\/value-object\/admin-id.vo['"]/g, "'@admin/domain/value-objects/admin-id.vo'");
    content = content.replace(/['"]@shared\/domain\/value-object\/user-id.vo['"]/g, "'@user/domain/value-objects/user-id.vo'");
    fs.writeFileSync(filePath, content);
}

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.ts')) {
            fixImportsInFile(fullPath);
        }
    }
}

processDirectory(targetDir);
