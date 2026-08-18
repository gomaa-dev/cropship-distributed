import * as net from 'net';

export class IpAddress {
  private constructor(public readonly value: string) {
    this.validate(value);
  }

  static create(ip: string): IpAddress {
    return new IpAddress(ip);
  }

  private validate(ip: string): void {
    if (net.isIP(ip) === 0) {
      throw new Error(`Invalid IP address: ${ip}`);
    }
  }

  get version(): 4 | 6 {
    return net.isIP(this.value) as 4 | 6;
  }

  isPrivate(): boolean {
    // Simple private IP check
    if (this.version === 4) {
      const parts = this.value.split('.').map(Number);
      return (
        parts[0] === 10 ||
        (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
        (parts[0] === 192 && parts[1] === 168) ||
        parts[0] === 127
      );
    }
    // IPv6 private/localhost
    return this.value === '::1' || this.value.startsWith('fe80:');
  }

  toAnonymized(): string {
    if (this.version === 4) {
      const parts = this.value.split('.');
      parts[3] = '0';
      return parts.join('.');
    }
    // For IPv6, zero out the last 64 bits (4 groups)
    const parts = this.value.split(':');
    return parts.slice(0, 4).join(':') + ':0:0:0:0';
  }

  equals(other: IpAddress): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
