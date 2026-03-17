// Task 2.3 Insurance Contract
import {BaseContract} from "./BaseContract";

export class InsuranceContract extends BaseContract {
    insuranceType: string;
    premium: number;
    termYears: number;


    constructor(contractId: number, clientName: string, isActive: boolean, insuranceType: string, premium: number, termYears: number) {
        super(contractId, clientName, isActive);
        this.insuranceType = insuranceType;
        this.premium = premium;
        this.termYears = termYears;
    }

    calculateTotalPremium(): number {
        return this.premium * this.termYears * 12;
    }
}