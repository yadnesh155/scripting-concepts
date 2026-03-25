class BankAccount {

    private balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    deposit(amount: number): string {
        if (amount <= 0) {
            return "Invalid deposit amount.";
        }

        this.balance += amount;
        return `Deposited ${amount}. New Balance: ${this.balance}`;
    }

    withdraw(amount: number): string {
        if (amount > this.balance) {
            return "Insufficient balance.";
        }

        this.balance -= amount;
        return `Withdrawn ${amount}. Remaining Balance: ${this.balance}`;
    }

    getBalance(): number {
        return this.balance;
    }
}

const account = new BankAccount(1000);

function depositMoney(): void {
    const input = document.getElementById("amount") as HTMLInputElement;
    const output = document.getElementById("output") as HTMLElement;

    const amount = Number(input.value);
    output.textContent = account.deposit(amount);
}

function withdrawMoney(): void {
    const input = document.getElementById("amount") as HTMLInputElement;
    const output = document.getElementById("output") as HTMLElement;

    const amount = Number(input.value);
    output.textContent = account.withdraw(amount);
}