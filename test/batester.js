"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var bankaccount_1 = require("./bankaccount");
var joeAccount = new bankaccount_1.BankAccount('IE64BOFI90583812345678', 'Joe Bloggs', 1000);
console.log("IBAN = ".concat(joeAccount.getIBAN));
console.log("customername = ".concat(joeAccount.getCustomerName));
console.log("balance = ".concat(joeAccount.getBalance));
joeAccount.setBalance = 2000;
console.log("balance = ".concat(joeAccount.getBalance));
joeAccount.deposit(1000);
console.log("balance = ".concat(joeAccount.getBalance));
joeAccount.withdraw(2000);
console.log("balance = ".concat(joeAccount.getBalance));
// console.log(`interst earned = ${joeAccount.calculateInterest()}`);                   // should cause a access error (comment out this line)
console.log("balance(+interest) = ".concat(joeAccount.getBalancePlusInterest()));
console.log(joeAccount.print());
var maryAccount = new bankaccount_1.BankAccount('IE64BOFI90583887654321', 'Mary Bloggs');
console.log("balance = ".concat(maryAccount.getBalance));
