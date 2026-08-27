import { Test, TestingModule } from '@nestjs/testing';
import { GeoIpGateway } from '@modules/audit/infra/gateways/geoip.gateway';
import { IpAddress } from '@modules/audit/domain/value-objects/ip-address.vo';

describe('GeoIpGateway (Contract)', () => {
  let gateway: GeoIpGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeoIpGateway],
    }).compile();

    gateway = module.get<GeoIpGateway>(GeoIpGateway);
  });

  it('should return null for any IP (placeholder implementation)', async () => {
    const ip = IpAddress.create('8.8.8.8');
    const result = await gateway.resolve(ip);
    expect(result).toBeNull();
  });
});
