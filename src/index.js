import './styles.css';
import { showAddMerchantForm, showAddTransactionForm } from './dom.js';
import { Merchant } from "./merchant.js";
import { addMerchant } from "./merchantRepository.js";
import { Transaction } from "./transaction.js";

const controller = (() => {
    const searchLink = document.querySelector("#search");
    const addMerchantLink = document.querySelector("#add-merchant");
    const addTransactionLink = document.querySelector("#add-transaction");
    const viewMerchantsLink = document.querySelector("#view-merchants");
    const viewTransactionsLink = document.querySelector("#view-transactions");

    const newMerchantName = document.querySelector("#new-merchant-name");
    const newMerchantMCC = document.querySelector("#new-merchant-mcc");

    const newTransactionMerchant = document.querySelector("#new-transaction-merchant");
    const newTransactionAmount = document.querySelector("#new-transaction-amount");
    const newTransactionReferenceNumber = document.querySelector("#new-transaction-reference-number");

    const submitNewMerchant = document.querySelector("#submit-new-merchant");
    const submitNewTransaction = document.querySelector("#submit-new-transaction");

    addMerchantLink.addEventListener("click", () => {
        showAddMerchantForm();
    });

    submitNewMerchant.addEventListener("click", (e) => {
        e.preventDefault();
        const newMerchant = new Merchant(newMerchantName.value, newMerchantMCC.value);
        addMerchant(newMerchant);
        newMerchantName.value = "";
        newMerchantMCC.value = "";
    })

    addTransactionLink.addEventListener("click", () => {
        showAddTransactionForm();
    });

    submitNewTransaction.addEventListener("click", () => {
        const newTransaction = new Transaction(newTransactionMerchant.value, Number(newTransactionAmount.value), newTransactionReferenceNumber.value);
        console.log(newTransaction);
    });

})();