import { Merchant } from "./merchant.js";

const rawData = localStorage.getItem('merchants') || '[]';
const plainObjectsArray = JSON.parse(rawData);
let merchants = plainObjectsArray.map(data => Merchant.fromJSON(data));

const saveToStorage = () => {
    try {
        localStorage.setItem('merchants', JSON.stringify(merchants));
    } catch (error) {
        console.error("LocalStorage save failed:", error);
    }
};

const checkMerchantBase = () => {
    return merchants.length === 0 ? "empty" : "not empty";
};

const addMerchant = (merchant) => {
    merchants.push(merchant);
    saveToStorage();
};

const removeMerchant = (id) => {
    const targetIndex = merchants.findIndex(obj => obj.merchantId === Number(id))
        if (targetIndex !== -1){
            merchants.splice(targetIndex, 1);
            saveToStorage();
        };
};

const addTransaction = (merchantId, transaction) => {
    if(merchants.find(obj => obj.merchantId === merchantId) === undefined){
        alert("Incorrect MID");
    } else {
        merchants.find(obj => obj.merchantId === merchantId).addTransactionToLedger(transaction);
        saveToStorage();
    }
};

const deleteTransaction = (merchantId, referenceNumber) => {
    const merchant = merchants.find(obj => obj.merchantId === merchantId);
    if (merchant) {
        const targetIndex = merchant.transactions.findIndex(t => t.referenceNumber === referenceNumber);
        if (targetIndex !== -1) {
            merchant.removeTransactionFromLedger(targetIndex);
            saveToStorage(); // Autosave happens safely inside the repository layer!
        }
    }
}

const getMerchants = () => {
    return merchants;
};

export { addMerchant, removeMerchant, addTransaction, deleteTransaction, checkMerchantBase, getMerchants, saveToStorage };