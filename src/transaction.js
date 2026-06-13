export class Transaction {
    constructor(transactionAmount, referenceNumber){
        this.transactionAmount = transactionAmount;
        this.referenceNumber = referenceNumber;
        this.dateAndTime = new Date();
    }
};