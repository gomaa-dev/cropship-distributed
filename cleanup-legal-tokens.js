const fs = require('fs');

const contractPath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/domain/contracts/legal.repository.interface.ts';
if (fs.existsSync(contractPath)) fs.unlinkSync(contractPath);

const tokensPath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/domain/contracts/repository-tokens.ts';
if (fs.existsSync(tokensPath)) {
    let content = fs.readFileSync(tokensPath, 'utf-8');
    content = content.replace(/export const LEGAL_REPO_TOKEN = Symbol\('LEGAL_REPO_TOKEN'\);\r?\n/g, '');
    fs.writeFileSync(tokensPath, content);
}
console.log("Cleaned up Legal tokens");
