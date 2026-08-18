const fs = require('fs');

const useCasePath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/application/use-cases/legal.use-case.ts';
if (fs.existsSync(useCasePath)) fs.unlinkSync(useCasePath);

const aggregatePath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/domain/aggregates/legal-document.aggregate.ts';
if (fs.existsSync(aggregatePath)) fs.unlinkSync(aggregatePath);

const modulePath = 'c:/CROPSHIP/cropship/microservices/admin-service/src/admin-service.module.ts';
if (fs.existsSync(modulePath)) {
    let content = fs.readFileSync(modulePath, 'utf-8');
    content = content.replace(/import \{ LegalRepository \} from '\.\/infrastructure\/persistence\/repositories\/legal\.repository';\r?\n/g, '');
    content = content.replace(/import \{ LegalService \} from '\.\/application\/use-cases\/legal\.use-case';\r?\n/g, '');
    content = content.replace(/LEGAL_REPO_TOKEN,\r?\n\s+/g, '');
    content = content.replace(/\{ provide: LEGAL_REPO_TOKEN, useClass: LegalRepository \},\r?\n\s+/g, '');
    content = content.replace(/LegalService,\r?\n\s+/g, '');
    fs.writeFileSync(modulePath, content);
}

const schemaPath = 'c:/CROPSHIP/cropship/microservices/admin-service/prisma/schema.prisma';
if (fs.existsSync(schemaPath)) {
    let content = fs.readFileSync(schemaPath, 'utf-8');
    content = content.replace(/model LegalDocument \{[\s\S]*?\}/g, '');
    fs.writeFileSync(schemaPath, content);
}
console.log("Cleaned up hallucinated Legal layer");
