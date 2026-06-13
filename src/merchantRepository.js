const merchants = [];

const checkMerchantBase = () => {
    return merchants.length === 0 ? "empty" : "not empty";
};

const addMerchant = (merchant) => {
    merchants.push(merchant);

    console.log(merchants);
};

const addTransaction = (merchantId, transaction) => {
    if(merchants.find(obj => obj.merchantId === merchantId) === undefined){
        alert("Incorrect MID");
    } else {
        merchants.find(obj => obj.merchantId === merchantId).transactions.push(transaction)
    }
    console.log(merchants);
};

const getMerchants = () => {
    return merchants;
};

export { addMerchant, addTransaction, checkMerchantBase, getMerchants };