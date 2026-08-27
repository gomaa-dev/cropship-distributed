import { DiscountType } from '@shared/domain/enums/prisma-enums';

import { CreatePromoCodeUseCase } from '@modules/promotion/application/use-cases/create-promo-code.usecase';

describe('CreatePromoCodeUseCase (Behavioral)', () => {
  let useCase: CreatePromoCodeUseCase;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = {
      save: jest.fn(),
    };
    useCase = new CreatePromoCodeUseCase(mockRepo);
  });

  it('should successfully create a promo code', async () => {
    const command = {
      code: 'WELCOME10',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 1000n, // 10%
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 86400000),
      createdBy: 'admin-1',
    };

    const result = await useCase.execute(command);

    expect(result.code.value).toBe('WELCOME10');
    expect(mockRepo.save).toHaveBeenCalled();
  });
});
