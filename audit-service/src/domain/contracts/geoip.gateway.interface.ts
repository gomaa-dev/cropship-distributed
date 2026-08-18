import { IpAddress } from '../value-objects/ip-address.vo';
import { Geolocation } from '../value-objects/geolocation.vo';

export abstract class IGeoIpGateway {
  abstract resolve(ip: IpAddress): Promise<Geolocation | null>;
}
