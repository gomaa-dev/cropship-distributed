const fs = require('fs');
const path = require('path');

const targetDir = 'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence';

function fixImportsInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Fix absolute shared paths
    content = content.replace(/['"]src\/shared\/([^'"]+)['"]/g, "'@shared/$1'");
    
    // Fix relative shared paths from deeply nested monolith structure
    content = content.replace(/['"]\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/shared\/([^'"]+)['"]/g, "'@shared/$1'");
    content = content.replace(/['"]\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/shared\/([^'"]+)['"]/g, "'@shared/$1'");
    content = content.replace(/['"]\.\.\/\.\.\/\.\.\/\.\.\/shared\/([^'"]+)['"]/g, "'@shared/$1'");
    
    // Fix domain/models -> domain/aggregates
    content = content.replace(/['"]\.\.\/\.\.\/\.\.\/domain\/models\/([^'"]+)['"]/g, "'../../../domain/aggregates/$1'");
    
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
console.log('Fixed imports in ' + targetDir);
