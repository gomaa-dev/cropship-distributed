export interface VehicleProps {
  type: string;
  number: string;
  licensePlate: string;
  maxVolumeLiters: number;
  maxWeightKg: number;
  hasRefrigeration: boolean;
}

export class Vehicle {
  private constructor(private readonly props: VehicleProps) {
    this.validate(props);
  }

  get type(): string {
    return this.props.type;
  }

  get number(): string {
    return this.props.number;
  }

  get licensePlate(): string {
    return this.props.licensePlate;
  }

  get maxWeightKg(): number {
    return this.props.maxWeightKg;
  }

  get maxVolumeLiters(): number {
    return this.props.maxVolumeLiters;
  }

  get hasRefrigeration(): boolean {
    return this.props.hasRefrigeration;
  }

  static create(props: VehicleProps): Vehicle {
    return new Vehicle(props);
  }

  isRefrigerated(): boolean {
    return this.hasRefrigeration;
  }

  canCarry(weightKg: number, volumeLiters: number): boolean {
    return weightKg <= this.maxWeightKg && volumeLiters <= this.maxVolumeLiters;
  }

  private validate(props: VehicleProps): void {
    if (props.maxWeightKg < 0) {
      throw new Error('Max weight cannot be negative');
    }
    if (props.maxVolumeLiters < 0) {
      throw new Error('Max volume cannot be negative');
    }
    if (!props.licensePlate || props.licensePlate.trim().length === 0) {
      throw new Error('License plate is required');
    }
  }

  equals(other: Vehicle): boolean {
    return this.licensePlate === other.licensePlate;
  }

  toObject(): VehicleProps {
    return { ...this.props };
  }
}
