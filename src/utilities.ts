import type { Ref } from "vue";
import type { Check, SavedBankAccount, SavedBankAccountMapping } from "./types";

function formatMoney(number: string) {
    const numberFloat: number = parseFloat(number);
    return numberFloat.toLocaleString("en-US", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

// LocalStorage related
export const saveToHistory = (check: Check) => {
    const checkList: Check[] = JSON.parse(localStorage.getItem("checkHistory") || "[]");
    checkList.push(check);
    localStorage.setItem("checkHistory", JSON.stringify(checkList));
};

export const loadHistory = (history: Ref<Check[]>) => {
    try {
        history.value = JSON.parse(localStorage.getItem("checkHistory") ?? "[]");
    } catch {
        history.value = [];
    }
};

export const deleteHistoryItem = (history: Check[], index: number) => {
    history.splice(index, 1);
    localStorage.setItem("checkHistory", JSON.stringify(history));
};

export const updateBankAccount = (uuid: string, bankAccount: SavedBankAccount) => {
    const bankAccountMapping: SavedBankAccountMapping = JSON.parse(localStorage.getItem("bankAccounts") || "{}");
    bankAccountMapping[uuid] = bankAccount;
    localStorage.setItem("bankAccounts", JSON.stringify(bankAccountMapping));
};

export const loadBankAccounts = (bankAccounts: Ref<SavedBankAccountMapping>) => {
    try {
        bankAccounts.value = JSON.parse(localStorage.getItem("bankAccounts") ?? "{}");
    } catch {
        bankAccounts.value = {};
    }
};

export const deleteBankAccount = (uuid: string) => {
    const bankAccountMapping: SavedBankAccountMapping = JSON.parse(localStorage.getItem("bankAccounts") || "{}");
    delete bankAccountMapping[uuid];
    localStorage.setItem("bankAccounts", JSON.stringify(bankAccountMapping));
};

export { formatMoney };
