export class Merchant {
    constructor(name, mcc){
        this.name = name;
        this.mcc = mcc;
        this.transactions = [];
    }

    addTransactionToLedger = (transaction) => {
        this.transactions.push(transaction);
    };

    totalLedgerCount = () => {
        console.log('Adding all transaction totals together...');
    };
};