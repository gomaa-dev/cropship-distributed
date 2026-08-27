import { Money } from '@shared/domain/value-object/money.vo';

describe('Money Value Object', () => {
  it('should create from decimal', () => {
    const money = Money.fromDecimal(19.99);
    expect(money.cents).toBe(1999n);
    expect(money.decimal).toBe(19.99);
  });

  it('should create from cents', () => {
    const money = Money.fromCents(1000);
    expect(money.cents).toBe(1000n);
    expect(money.decimal).toBe(10);
  });

  it('should create zero', () => {
    const money = Money.zero();
    expect(money.cents).toBe(0n);
  });

  it('should add money', () => {
    const m1 = Money.fromDecimal(10);
    const m2 = Money.fromDecimal(5.5);
    const result = m1.add(m2);
    expect(result.decimal).toBe(15.5);
  });

  it('should subtract money', () => {
    const m1 = Money.fromDecimal(10);
    const m2 = Money.fromDecimal(5.5);
    const result = m1.subtract(m2);
    expect(result.decimal).toBe(4.5);
  });

  it('should throw if subtraction results in negative', () => {
    const m1 = Money.fromDecimal(5);
    const m2 = Money.fromDecimal(10);
    expect(() => m1.subtract(m2)).toThrow('Insufficient funds for subtraction');
  });

  it('should throw if currency mismatch', () => {
    const m1 = Money.fromDecimal(10, 'EGP');
    const m2 = Money.fromDecimal(10, 'USD');
    expect(() => m1.add(m2)).toThrow(/Currency mismatch/);
  });

  it('should multiply', () => {
    const money = Money.fromDecimal(10);
    const result = money.multiply(1.5);
    expect(result.decimal).toBe(15);
  });

  it('should calculate percentage', () => {
    const money = Money.fromDecimal(100);
    const result = money.percentage(14);
    expect(result.decimal).toBe(14);
  });

  it('should compare', () => {
    const m1 = Money.fromDecimal(10);
    const m2 = Money.fromDecimal(20);
    expect(m1.isGreaterThan(m2)).toBe(false);
    expect(m2.isGreaterThan(m1)).toBe(true);
  });
});
