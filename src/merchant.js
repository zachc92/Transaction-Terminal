export class Merchant {
    constructor(name, mcc){
        this.name = name;
        this.mcc = mcc;
        this.merchantId = Math.round(Math.random() * 1000000);
        this.transactions = [];
    }

    addTransactionToLedger = (transaction) => {
        this.transactions.push(transaction);
    };

    searchTransactionLedger = (referenceId) => {
        console.log('hi');
    };

    totalLedgerCount = () => {
        console.log('Adding all transaction totals together...');
    };
};