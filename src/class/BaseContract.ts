// Task 1: Creating Base contract

export class BaseContract {
    contractId: number
    clientName: string
    isActive: boolean

    constructor(contractId: number, clientName: string, isActive: boolean) {
        this.contractId = contractId;
        this.clientName = clientName;
        this.isActive = isActive;
    }

    activate(): void {
        this.isActive = true;
    }

    deactivate(): void {
        this.isActive = false;
    }
}