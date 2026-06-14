const merchants = [];

const checkMerchantBase = () => {
    return merchants.length === 0 ? "empty" : "not empty";
};

const addMerchant = (merchant) => {
    merchants.push(merchant);
};

const addTransaction = (merchantId, transaction) => {
    if(merchants.find(obj => obj.merchantId === merchantId) === undefined){
        alert("Incorrect MID");
    } else {
        merchants.find(obj => obj.merchantId === merchantId).addTransactionToLedger(transaction);
    }
};

const getMerchants = () => {
    return merchants;
};

export { addMerchant, addTransaction, checkMerchantBase, getMerchants };