"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
var BankAccount = /** @class */ (function () {
    function BankAccount(iban, customername, balance) {
        if (balance === void 0) { balance = 0; }
        this.iban = iban;
        this.customername = customername;
        this.balance = balance;
        this.interestRate = 0.10;
    }
    Object.defineProperty(BankAccount.prototype, "getBalance", {
        get: function () {
            return this.balance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(BankAccount.prototype, "setBalance", {
        set: function (balance) {
            this.balance = balance;
        },
        enumerable: false,
        configurable: true
    });
    BankAccount.prototype.deposit = function (amount) {
        this.balance = this.balance + amount;
    };
    BankAccount.prototype.withdraw = function (amount) {
        this.balance = this.balance - amount;
    };
    Object.defineProperty(BankAccount.prototype, "getIBAN", {
        get: function () {
            return this.iban;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(BankAccount.prototype, "getCustomerName", {
        get: function () {
            return this.customername;
        },
        enumerable: false,
        configurable: true
    });
    BankAccount.prototype.calculateInterest = function () {
        return this.balance * this.interestRate;
    };
    BankAccount.prototype.print = function () {
        return "IBAN: ".concat(this.iban, ", Customer: ").concat(this.customername, ", Balance: ").concat(this.balance);
    };
    BankAccount.prototype.getBalancePlusInterest = function () {
        return this.balance + this.calculateInterest();
    };
    return BankAccount;
}());
exports.BankAccount = BankAccount;
