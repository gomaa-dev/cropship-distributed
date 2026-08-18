const fs = require('fs');

const fixUseCase = (filePath, isRemaining) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace("import { IOrderRepository } from '../../domain/contracts/order.repository.interface';", "import { IOrderApi } from '@shared/contracts/order/api/order-api.interface';");
    content = content.replace("import { OrderId } from '@order/domain/value-objects/order-id.vo';\n", "");
    content = content.replace("private readonly orderRepository: IOrderRepository,", "private readonly orderApi: IOrderApi,");
    content = content.replace("const order = await this.orderRepository.findById(OrderId.fromString(orderId));", "const order = await this.orderApi.getOrderById(orderId);");
    content = content.replace("if (order.userId !== userId)", "if (order.customerId !== userId)");
    if (!isRemaining) {
        content = content.replace("const isSplit = order.paymentMethod === PaymentMethod.SPLIT_PAYMENT;", "const isSplit = order.paymentMethod === 'SPLIT_PAYMENT';");
    }
    fs.writeFileSync(filePath, content);
}

fixUseCase('c:/CROPSHIP/cropship/microservices/payment-service/src/application/use-cases/manual/submit-manual-payment.usecase.ts', false);
fixUseCase('c:/CROPSHIP/cropship/microservices/payment-service/src/application/use-cases/manual/submit-remaining-payment.usecase.ts', true);
