const addMerchantForm = document.querySelector("#add-merchant-form");
const addTransactionForm = document.querySelector("#add-transaction-form");
const merchantDisplay = document.querySelector("#merchant-display");
const merchantTransactionDisplay = document.querySelector("#merchant-transaction-display");
const allTransactionDisplay = document.querySelector("#all-transaction-display");

const toggleMainDisplay = (e) => {
    addMerchantForm.style.display = "none";
    addTransactionForm.style.display = "none";
    merchantDisplay.style.display = "none";
    merchantTransactionDisplay.style.display = "none";
    allTransactionDisplay.style.display = "none";
    merchantTransactionDisplay.textContent = '';
    allTransactionDisplay.textContent = '';

    switch(e){
        case "add-merchant":
            addMerchantForm.style.display = "flex";
            break;
        case "add-transaction":
            addTransactionForm.style.display = "flex";
            break;
        case "view-merchants":
            merchantDisplay.style.display = "flex";
            break;
        case "view-transactions":
            allTransactionDisplay.style.display = "flex";
            break;
        case "ledger":
            merchantTransactionDisplay.style.display = "flex";
            break;
    };
};

const showAddMerchantForm = (e) => {
    toggleMainDisplay(e);
};

const showAddTransactionForm = (e) => {
    toggleMainDisplay(e);
};

const showMerchantDisplay = (e) => {
    toggleMainDisplay(e);
};

const createMerchantEntry = (merchant) => {
    const merchantDiv = document.createElement("div");
    const merchantName = document.createElement("h3");
    const merchantId = document.createElement("p");
    const merchantMCC = document.createElement("p");
    const merchantViewLedger = document.createElement("button");
    const removeMerchant = document.createElement("button");

    merchantViewLedger.addEventListener("click", (e) => {
        viewMerchantTransactions(e, merchant);
    });

    merchantDiv.id = merchant.merchantId;
    merchantName.textContent = merchant.name;
    merchantId.textContent = `Merchant ID: ${merchant.merchantId}`;
    merchantMCC.textContent = `MCC: ${merchant.mcc}`;
    merchantViewLedger.textContent = "View Ledger";
    merchantViewLedger.data = "ledger";
    removeMerchant.textContent = "Delete Merchant";
    removeMerchant.data = "delete-merchant";

    merchantDiv.append(merchantName, merchantId, merchantMCC, merchantViewLedger, removeMerchant);
    merchantDisplay.appendChild(merchantDiv);
};

const removeMerchantEntry = (id) => {
    document.getElementById(id).remove();
};

const viewMerchantTransactions = (e, merchant) => {
    toggleMainDisplay(e.target.data);

    const totalViewDiv = document.createElement("div");
    const totalView = document.createElement("p");

    merchant.transactions.forEach(element => {
        const transactionDiv = document.createElement("div");
        const transactionAmount = document.createElement("p");
        const transactionReferenceNumber = document.createElement("p");
        const transactionDate = document.createElement("p");
        const removeTransaction = document.createElement("button");

        transactionAmount.textContent = `Transaction Amount: ${element.transactionAmount.toFixed(2)}`;
        transactionDiv.id = element.referenceNumber;
        transactionReferenceNumber.textContent = `Reference Number: ${element.referenceNumber}`
        transactionReferenceNumber.id = element.referenceNumber;
        transactionDate.textContent = element.dateAndTime;
        removeTransaction.textContent = "Delete";

        removeTransaction.addEventListener("click", (e) => {
            const targetIndex = merchant.transactions.findIndex(obj => obj.referenceNumber === element.referenceNumber)
            if (targetIndex !== -1){
                merchant.removeTransactionFromLedger(targetIndex);
                totalView.textContent = `Ledger Total: ${merchant.totalLedgerAmount().toFixed(2)}`;
            };
            e.target.parentElement.remove();
        });

        transactionDiv.append(transactionDate, transactionReferenceNumber, transactionAmount, removeTransaction);
        merchantTransactionDisplay.appendChild(transactionDiv);        
    });

    totalView.textContent = `Ledger Total: ${merchant.totalLedgerAmount().toFixed(2)}`;

    totalViewDiv.appendChild(totalView);
    merchantTransactionDisplay.appendChild(totalViewDiv);
};

const viewAllTransactions = (e, merchants) => {
    toggleMainDisplay(e);
    merchants.forEach(merchant => {
        const transactionsMerchantDiv = document.createElement("div");
        const transactionsMerchantName = document.createElement("h3");
        const transactionsMerchantTotal = document.createElement("p");

        transactionsMerchantName.textContent = merchant.name;

        transactionsMerchantDiv.append(transactionsMerchantName, document.createElement("hr"));

        merchant.transactions.forEach(transaction => {
            const transactionsMerchantTransactionDiv = document.createElement("div");
            const transactionsMerchantTransactionAmount = document.createElement("p");
            const transactionsMerchantTransactionReferenceNumber = document.createElement("p");
            const transactionsMerchantTransactionDate = document.createElement("p");
            
            transactionsMerchantTransactionDate.textContent = transaction.dateAndTime;
            transactionsMerchantTransactionReferenceNumber.textContent = `Reference Number: ${transaction.referenceNumber}`;
            transactionsMerchantTransactionAmount.textContent = `Transaction Amount: ${transaction.transactionAmount.toFixed(2)}`;

            transactionsMerchantDiv.append(transactionsMerchantTransactionDate, transactionsMerchantTransactionAmount, transactionsMerchantTransactionReferenceNumber, document.createElement("hr"));
        });

        transactionsMerchantTotal.textContent = `Ledger Total: ${merchant.totalLedgerAmount().toFixed(2)}`;

        transactionsMerchantDiv.appendChild(transactionsMerchantTotal);

        allTransactionDisplay.appendChild(transactionsMerchantDiv);
    });
};

export { showAddMerchantForm, showAddTransactionForm, showMerchantDisplay, createMerchantEntry, removeMerchantEntry, viewMerchantTransactions, viewAllTransactions };