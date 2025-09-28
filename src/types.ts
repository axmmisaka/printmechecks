export interface BankAccount {
    accountHolderName: string;
    accountHolderAddress: string;
    accountHolderCity: string;
    accountHolderState: string;
    accountHolderZip: string;
    accountHolderPhoneNumber: string;
    bankName: string;
    routingNumber: string;
    bankAccountNumber: string;
}

export interface SavedBankAccount extends BankAccount {
    lastCheckNumber: number;
}

export interface SavedBankAccountMapping {
    [uuid: string]: SavedBankAccount;
}

export interface Check extends BankAccount {
    checkNumber: string;
    date: string;
    condition: string;
    amount: string;
    payTo: string;
    additionalPayToInfo: string;
    memo: string;
    signature: string;
}
