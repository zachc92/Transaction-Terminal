import './styles.css';
import { showAddMerchantForm, showAddTransactionForm, showMerchantDisplay, createMerchantEntry, removeMerchantEntry, viewMerchantTransactions, viewAllTransactions } from './dom.js';
import { Merchant } from "./merchant.js";
import { addMerchant, removeMerchant, addTransaction, checkMerchantBase, getMerchants } from "./merchantRepository.js";
import { Transaction } from "./transaction.js";

const controller = (() => {
    // const searchLink = document.querySelector("#search");
    // const searchForm = document.querySelector("#search-form");
    const addMerchantLink = document.querySelector("#add-merchant");
    const addTransactionLink = document.querySelector("#add-transaction");
    const viewMerchantsLink = document.querySelector("#view-merchants");
    const viewTransactionsLink = document.querySelector("#view-transactions");

    const mainBody = document.querySelector("#main-body");

    const newMerchantName = document.querySelector("#new-merchant-name");
    const newMerchantMCC = document.querySelector("#new-merchant-mcc");

    const newTransactionMerchantId = document.querySelector("#new-transaction-merchant-id");
    const newTransactionAmount = document.querySelector("#new-transaction-amount");
    const newTransactionReferenceNumber = document.querySelector("#new-transaction-reference-number");

    const submitNewMerchant = document.querySelector("#submit-new-merchant");
    const submitNewTransaction = document.querySelector("#submit-new-transaction");

    // searchLink.addEventListener("click", () => {
    //     if(searchForm.style.display === "flex"){
    //         searchForm.style.display = "none";
    //         return;
    //     }
    //     searchForm.style.display = "flex";
    // });

    const pageLoad = () => {
        if(checkMerchantBase() === "empty"){
            showAddMerchantForm("add-merchant");
        } else {
            showAddMerchantForm("view-merchants");
        }
    };

    pageLoad();

    mainBody.addEventListener("click", (e) => {
        if(e.target.data === "delete-merchant"){
            if(prompt("Type DELETE to remove this merchant and all their data.\nThis is irreversible.") === "DELETE"){
                removeMerchant(e.target.parentElement.id);
                removeMerchantEntry(e.target.parentElement.id);
            } else {
                alert("Merchant not removed.");
            };
        };
    });

    addMerchantLink.addEventListener("click", (e) => {
        showAddMerchantForm(e.target.parentElement.id);
    });

    submitNewMerchant.addEventListener("click", (e) => {
        e.preventDefault();
        if(newMerchantName.value === ""){
            alert("Please enter a merchant name.");
            return;
        }
        if(newMerchantMCC.value === ""){
            alert("Please enter the merchant's MCC.");
            return;
        }
        const newMerchant = new Merchant(newMerchantName.value, newMerchantMCC.value);
        addMerchant(newMerchant);
        createMerchantEntry(newMerchant);
        newMerchantName.value = "";
        newMerchantMCC.value = "";
    })

    addTransactionLink.addEventListener("click", (e) => {
        if(checkMerchantBase() === "empty"){
            alert("Please add a merchant first.");
            return;
        }
        showAddTransactionForm(e.target.parentElement.id);
    });

    submitNewTransaction.addEventListener("click", (e) => {
        if(newTransactionAmount.value === ""){
            alert("Please enter a valid transaction amount (e.g., 400.00)");
            return;
        }

        if (/\.\d{3,}/.test(newTransactionAmount.value) === true) {
            alert("Please enter a valid transaction amount (e.g., 400.00)");
            return;
        }

        if(newTransactionReferenceNumber.value === ""){
            alert("Please enter a reference number");
            return;
        }
        e.preventDefault();
        const newTransaction = new Transaction(Number(newTransactionAmount.value), newTransactionReferenceNumber.value);
        addTransaction(Number(newTransactionMerchantId.value), newTransaction);
        newTransactionAmount.value = '';
        newTransactionReferenceNumber.value = '';
    });

    viewMerchantsLink.addEventListener("click", (e) => {
        if(checkMerchantBase() === "empty"){
            alert("Please add a merchant first.");
            return;
        }
        showMerchantDisplay(e.target.parentElement.id);
    });

    viewTransactionsLink.addEventListener("click", (e) => {
        if(checkMerchantBase() === "empty"){
            alert("Please add a merchant first.");
            return;
        }
        viewAllTransactions(e.target.parentElement.id, getMerchants());
    })

})();