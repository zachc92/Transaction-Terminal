export class Transaction {
    constructor(merchantName, transactionAmount, referenceNumber){
        this.merchantName = merchantName;
        this.transactionAmount = transactionAmount;
        this.referenceNumber = referenceNumber;
    }
};