const addMerchantForm = document.querySelector("#add-merchant-form");
const addTransactionForm = document.querySelector("#add-transaction-form");

const showAddMerchantForm = () => {
    addMerchantForm.style.display = "flex";
    addTransactionForm.style.display = "none";
};

const showAddTransactionForm = () => {
    addTransactionForm.style.display = "flex";
    addMerchantForm.style.display = "none";
};

export { showAddMerchantForm, showAddTransactionForm };