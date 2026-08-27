import { CampaignPersistenceMapper } from '@modules/promotion/infra/mappers/campaign-persistence.mapper';
import { CampaignStatus, UserCountry, CustomerType } from '@shared/domain/enums';

describe('CampaignPersistenceMapper', () => {
  const raw = {
    id: 'b6c7a7b0-7b0b-4b0b-8b0b-0b0b0b0b0b0b',
    name: 'Summer Sale',
    description: 'Summer sale campaign',
    targetSegment: ['summer-segment'],
    targetCountries: [UserCountry.EG],
    targetCustomerTypes: [CustomerType.CONSUMER],
    totalBudget: 100000n,
    spentBudget: 5000n,
    maxRedemptions: 1000,
    totalRedemptions: 50,
    startsAt: new Date('2026-06-01'),
    endsAt: new Date('2026-08-31'),
    status: CampaignStatus.ACTIVE,
    createdBy: { adminId: 'admin-1' },
    updatedBy: { email: 'admin2@example.com' },
    publishedBy: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    publishedAt: new Date(),
    version: 1,
  };

  it('should map to domain correctly', () => {
    const campaign = CampaignPersistenceMapper.toDomain(raw);

    expect(campaign.id.value).toBe(raw.id);
    expect(campaign.toObject().createdBy).toBe('admin-1');
    expect(campaign.toObject().updatedBy).toBe('admin2@example.com');
  });

  it('should map to persistence correctly', () => {
    const campaign = CampaignPersistenceMapper.toDomain(raw);
    const mappedRaw = CampaignPersistenceMapper.toPersistence(campaign);

    expect(mappedRaw.id).toBe(raw.id);
    expect(mappedRaw.createdBy).toEqual({ adminId: 'admin-1' });
    expect(mappedRaw.updatedBy).toEqual({ adminId: 'admin2@example.com' }); // It maps back as adminId
  });
});
