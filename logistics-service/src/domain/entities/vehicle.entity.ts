// @ts-nocheck
export interface VehicleProps {
    id: string;
    driverId: string;
    type: string;
    vehicleNumber: string;
    licensePlate: string;
    maxVolumeL: number;
    maxWeightKg: number;
    hasRefrigeration: boolean;
}

export class Vehicle {
    id: string;
    driverId: string;
    type: string;
    vehicleNumber: string;
    licensePlate: string;
    maxVolumeL: number;
    maxWeightKg: number;
    hasRefrigeration: boolean;

    constructor(props: VehicleProps) {
        this.id = props.id;
        this.driverId = props.driverId;
        this.type = props.type;
        this.vehicleNumber = props.vehicleNumber;
        this.licensePlate = props.licensePlate;
        this.maxVolumeL = props.maxVolumeL;
        this.maxWeightKg = props.maxWeightKg;
        this.hasRefrigeration = props.hasRefrigeration;
    }
}
