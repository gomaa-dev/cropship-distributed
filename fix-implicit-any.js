const fs = require('fs');
const fixS = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace("s => s.trim()", "(s: string) => s.trim()");
    content = content.replace("s => s.trim()", "(s: string) => s.trim()");
    fs.writeFileSync(filePath, content);
}
fixS('c:/CROPSHIP/cropship/microservices/payment-service/src/application/use-cases/manual/submit-manual-payment.usecase.ts');
fixS('c:/CROPSHIP/cropship/microservices/payment-service/src/application/use-cases/manual/submit-remaining-payment.usecase.ts');
