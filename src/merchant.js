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

    removeTransactionFromLedger = (targetIndex) => {
        this.transactions.splice(targetIndex, 1);
    };

    // searchTransactionLedger = (referenceId) => {
    //     console.log('hi');
    // };

    totalLedgerAmount = () => {
        let totalCents = 0;
        this.transactions.forEach(transaction => {
            totalCents += Math.round(transaction.transactionAmount * 100);
        });
        return totalCents / 100;
    };
};