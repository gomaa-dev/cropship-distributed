const fs = require('fs');

const fixUseCase = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace("import { CustomerNotFoundException } from 'src/modules/customer/internal/domain/exceptions/customer.exceptions';", "import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';");
    content = content.replace("import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';\nimport { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';", "import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';");
    fs.writeFileSync(filePath, content);
}

fixUseCase('c:/CROPSHIP/cropship/microservices/order-service/src/application/use-cases/create-cart.usecase.ts');
fixUseCase('c:/CROPSHIP/cropship/microservices/order-service/src/application/use-cases/order-management.use-case.ts');
