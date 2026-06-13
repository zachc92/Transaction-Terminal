import './styles.css';
import { showAddMerchantForm, showAddTransactionForm, showMerchantDisplay, createMerchantEntry, viewMerchantTransactions, viewAllTransactions } from './dom.js';
import { Merchant } from "./merchant.js";
import { addMerchant, addTransaction, checkMerchantBase, getMerchants } from "./merchantRepository.js";
import { Transaction } from "./transaction.js";

const controller = (() => {
    const searchLink = document.querySelector("#search");
    const searchForm = document.querySelector("#search-form");
    const addMerchantLink = document.querySelector("#add-merchant");
    const addTransactionLink = document.querySelector("#add-transaction");
    const viewMerchantsLink = document.querySelector("#view-merchants");
    const viewTransactionsLink = document.querySelector("#view-transactions");

    const newMerchantName = document.querySelector("#new-merchant-name");
    const newMerchantMCC = document.querySelector("#new-merchant-mcc");

    const newTransactionMerchantId = document.querySelector("#new-transaction-merchant-id");
    const newTransactionAmount = document.querySelector("#new-transaction-amount");
    const newTransactionReferenceNumber = document.querySelector("#new-transaction-reference-number");

    const submitNewMerchant = document.querySelector("#submit-new-merchant");
    const submitNewTransaction = document.querySelector("#submit-new-transaction");

    searchLink.addEventListener("click", () => {
        if(searchForm.style.display === "flex"){
            searchForm.style.display = "none";
            return;
        }
        searchForm.style.display = "flex";
    });

    addMerchantLink.addEventListener("click", (e) => {
        showAddMerchantForm(e.target.parentElement.id);
    });

    submitNewMerchant.addEventListener("click", (e) => {
        e.preventDefault();
        const newMerchant = new Merchant(newMerchantName.value, newMerchantMCC.value);
        addMerchant(newMerchant);
        createMerchantEntry(newMerchant);
        newMerchantName.value = "";
        newMerchantMCC.value = "";
    })

    addTransactionLink.addEventListener("click", (e) => {
        if(checkMerchantBase() === "empty"){
            alert("Must Create a Merchant First");
            return;
        }
        showAddTransactionForm(e.target.parentElement.id);
    });

    submitNewTransaction.addEventListener("click", () => {
        const newTransaction = new Transaction(Number(newTransactionAmount.value), newTransactionReferenceNumber.value);
        addTransaction(Number(newTransactionMerchantId.value), newTransaction);
    });

    viewMerchantsLink.addEventListener("click", (e) => {
        showMerchantDisplay(e.target.parentElement.id);
    });

})();