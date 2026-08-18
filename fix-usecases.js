const fs = require('fs');
const filePath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/application/use-cases/config.use-cases.ts';
let content = fs.readFileSync(filePath, 'utf-8');
content = content.replace(/new SystemConfig\(\{/g, 'SystemConfig.create({');
content = content.replace(/findByKey\(/g, 'findByKeyAndCountry(');
content = content.replace(/findByKeyAndCountry\(dto\.key\)/g, 'findByKeyAndCountry(dto.key as any, null)');
content = content.replace(/findByKeyAndCountry\(key\)/g, 'findByKeyAndCountry(key as any, null)');
fs.writeFileSync(filePath, content);
console.log("Fixed config.use-cases.ts");
