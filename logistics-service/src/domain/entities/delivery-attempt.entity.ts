// @ts-nocheck
export interface DeliveryAttemptProps {
    id: string;
    deliveryId: string;
    attemptNumber: number;
    timestamp: Date;
    outcome: string;
    failureReason?: string;
    notes?: string;
}

export class DeliveryAttempt {
    id: string;
    deliveryId: string;
    attemptNumber: number;
    timestamp: Date;
    outcome: string;
    failureReason?: string;
    notes?: string;

    constructor(props: DeliveryAttemptProps) {
        this.id = props.id;
        this.deliveryId = props.deliveryId;
        this.attemptNumber = props.attemptNumber;
        this.timestamp = props.timestamp;
        this.outcome = props.outcome;
        this.failureReason = props.failureReason;
        this.notes = props.notes;
    }
}
