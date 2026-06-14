const merchants = [];

const checkMerchantBase = () => {
    return merchants.length === 0 ? "empty" : "not empty";
};

const addMerchant = (merchant) => {
    merchants.push(merchant);
};

const removeMerchant = (id) => {
    const targetIndex = merchants.findIndex(obj => obj.merchantId === Number(id))
        if (targetIndex !== -1){
            merchants.splice(targetIndex, 1);
        };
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

export { addMerchant, removeMerchant, addTransaction, checkMerchantBase, getMerchants };