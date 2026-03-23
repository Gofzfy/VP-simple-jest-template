import { BaseContract } from "../../src/class/BaseContract";
import { DepositContract } from "../../src/class/DepositContract";
import { InsuranceContract } from "../../src/class/InsuranceContract";
import { LoanContract} from "../../src/class/LoanContract";

// Task 3: Unit Tests
describe('Task 3: Unit Tests', () => {

    let baseContrUser: BaseContract;
    let depositContrUser : DepositContract;
    let loanContrUser: LoanContract;
    let insuranceContrUser: InsuranceContract;
    let currentContractTest: any // Adding a variable which will store current contract data for afterEach contract deactivation and console.log

    // Task 3.2 Using beforeEach
    beforeEach(() => {
        baseContrUser = new BaseContract('C-01', 'Stephan', false);
        depositContrUser = new DepositContract('C-02', 'Steven', false, 1000, 4);
        loanContrUser = new LoanContract('C-03', 'Steve', false, 1000, 97, 12);
        insuranceContrUser = new InsuranceContract('C-04', 'Stanislav', false, 'Health', 300, 2);
    });

    // Task 3.2 Deactivating contract with afterEach
    afterEach(() => {
        currentContractTest.deactivate();
        console.log(`Contract ${currentContractTest.contractId} was deactivated after test`);
    });

    test("Base contract", () => {
        currentContractTest = baseContrUser
        expect(currentContractTest.contractId).toBe('C-01');
        expect(currentContractTest.clientName).toBe('Stephan');
        expect(currentContractTest.isActive).toBeFalsy();
        currentContractTest.activate();
        expect(currentContractTest.isActive).toBeTruthy();
        currentContractTest.deactivate();
        expect(currentContractTest.isActive).toBeFalsy();
    });

    test('Deposit Contract', () => {
        currentContractTest = depositContrUser
        currentContractTest.activate()
        expect(currentContractTest.clientName).toBe('Steven')
        expect(currentContractTest.amount).toBe(1000)
        expect(currentContractTest.interestRate).toBe(4)
        expect(currentContractTest.isActive).toBeTruthy();
        expect(currentContractTest.calculateInterest()).toBe(40);
    });

    test('Loan Contract' , () => {
        currentContractTest = loanContrUser
        currentContractTest.activate();
        expect(currentContractTest.clientName).toBe('Steve')
        expect(currentContractTest.loanAmount).toBe(1000);
        expect(currentContractTest.monthlyPayment).toBe(97)
        expect(currentContractTest.loanTermMonths).toBe(12)
        expect(currentContractTest.isActive).toBeTruthy();
        expect(currentContractTest.calculateTotalPayment()).toBe(1164);
    });

    test('Insurance Contract' , () => {
        currentContractTest = insuranceContrUser
        currentContractTest.activate();
        expect(currentContractTest.clientName).toBe('Stanislav')
        expect(currentContractTest.insuranceType).toBe('Health')
        expect(currentContractTest.premium).toBe(300)
        expect(currentContractTest.termYears).toBe(2)
        expect(currentContractTest.isActive).toBeTruthy();
        expect(currentContractTest.calculateTotalPremium()).toBe(600);
    });
});