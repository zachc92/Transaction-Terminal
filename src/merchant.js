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

    totalLedgerAmount = () => {
        let totalCents = 0;
        this.transactions.forEach(transaction => {
            totalCents += Math.round(transaction.transactionAmount * 100);
        });
        return totalCents / 100;
    };

    static fromJSON(data) {
        const instance = new Merchant(data.name, data.mcc);
        instance.merchantId = data.merchantId; // Restore the original ID
        instance.transactions = data.transactions || []; // Restore historical transactions
        return instance;
    }
};