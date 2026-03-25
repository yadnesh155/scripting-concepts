var BankAccount = /** @class */ (function () {
    function BankAccount(initialBalance) {
        this.balance = initialBalance;
    }
    BankAccount.prototype.deposit = function (amount) {
        if (amount <= 0) {
            return "Invalid deposit amount.";
        }
        this.balance += amount;
        return "Deposited ".concat(amount, ". New Balance: ").concat(this.balance);
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount > this.balance) {
            return "Insufficient balance.";
        }
        this.balance -= amount;
        return "Withdrawn ".concat(amount, ". Remaining Balance: ").concat(this.balance);
    };
    BankAccount.prototype.getBalance = function () {
        return this.balance;
    };
    return BankAccount;
}());
var account = new BankAccount(1000);
function depositMoney() {
    var input = document.getElementById("amount");
    var output = document.getElementById("output");
    var amount = Number(input.value);
    output.textContent = account.deposit(amount);
}
function withdrawMoney() {
    var input = document.getElementById("amount");
    var output = document.getElementById("output");
    var amount = Number(input.value);
    output.textContent = account.withdraw(amount);
}
