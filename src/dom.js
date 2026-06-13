const addMerchantForm = document.querySelector("#add-merchant-form");
const addTransactionForm = document.querySelector("#add-transaction-form");
const merchantDisplay = document.querySelector("#merchant-display");
const merchantTransactionDisplay = document.querySelector("#merchant-transaction-display");
const allTransactionDisplay = document.querySelector("#all-transaction-display");

// const toggleMainDisplay = (e) => {
//     switch(e) {
//         case "add-merchant":
//             console.log('pipipupu');
//             break;
//     }
// };

const showAddMerchantForm = (e) => {
    // toggleMainDisplay(e);
    addMerchantForm.style.display = "flex";
    addTransactionForm.style.display = "none";
    merchantDisplay.style.display = "none";
    merchantTransactionDisplay.style.display = "none";
    allTransactionDisplay.style.display = "none";
};

const showAddTransactionForm = (e) => {
    // toggleMainDisplay(e);
    addTransactionForm.style.display = "flex";
    addMerchantForm.style.display = "none";
    merchantDisplay.style.display = "none";
    merchantTransactionDisplay.style.display = "none";
    allTransactionDisplay.style.display = "none";
};

const showMerchantDisplay = (e) => {
    // toggleMainDisplay(e);
    merchantDisplay.style.display = "flex";
    addTransactionForm.style.display = "none";
    addMerchantForm.style.display = "none";
    merchantTransactionDisplay.style.display = "none";
    allTransactionDisplay.style.display = "none";
};

const createMerchantEntry = (merchant) => {
    const merchantDiv = document.createElement("div");
    const merchantName = document.createElement("h3");
    const merchantId = document.createElement("p");
    const merchantMCC = document.createElement("p");
    const merchantViewLedger = document.createElement("button");

    merchantViewLedger.addEventListener("click", (e) => {
        viewMerchantTransactions(merchant);
    });

    merchantDiv.id = merchant.merchantId;
    merchantName.textContent = merchant.name;
    merchantId.textContent = `Merchant ID: ${merchant.merchantId}`;
    merchantMCC.textContent = `MCC: ${merchant.mcc}`;
    merchantViewLedger.textContent = "View Ledger";

    merchantDiv.append(merchantName, merchantId, merchantMCC, merchantViewLedger);
    merchantDisplay.appendChild(merchantDiv);
};

const viewMerchantTransactions = (merchant) => {
    // toggleMainDisplay(e);
    merchantTransactionDisplay.style.display = "flex";
    merchantDisplay.style.display = "none";
    addTransactionForm.style.display = "none";
    addMerchantForm.style.display = "none";
    allTransactionDisplay.style.display = "none";


};

const viewAllTransactions = (merchant) => {
    // toggleMainDisplay(e);
    allTransactionDisplay.style.display = "flex";
    merchantTransactionDisplay.style.display = "none";
    merchantDisplay.style.display = "none";
    addTransactionForm.style.display = "none";
    addMerchantForm.style.display = "none";
};

export { showAddMerchantForm, showAddTransactionForm, showMerchantDisplay, createMerchantEntry, viewMerchantTransactions, viewAllTransactions };