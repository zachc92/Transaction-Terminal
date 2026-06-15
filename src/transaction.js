export class Transaction {
    constructor(transactionAmount, referenceNumber, existingDate = null){
        this.transactionAmount = transactionAmount;
        this.referenceNumber = referenceNumber;
        this.dateAndTime = existingDate ? existingDate : new Date().toLocaleString();
    }
};