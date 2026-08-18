const fs = require('fs');
const filePath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/infrastructure/persistence/repositories/config.repository.ts';
let content = fs.readFileSync(filePath, 'utf-8');
content = content.replace(/class SystemConfigRepository/g, 'class ConfigRepository');
content = content.replace(/ISystemConfigRepository/g, 'IConfigRepository');
content = content.replace(/system-config.repository.interface/g, 'config.repository.interface');
fs.writeFileSync(filePath, content);
console.log("Renamed config repository");
