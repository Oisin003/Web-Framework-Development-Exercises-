import { BankAccount } from './bankaccount';

let joeAccount = new BankAccount('IE64BOFI90583812345678','Joe Bloggs',1000);
console.log(`IBAN = ${joeAccount.getIBAN}`);
console.log(`customername = ${joeAccount.getCustomerName}`);
console.log(`balance = ${joeAccount.getBalance}`);

joeAccount.setBalance = 2000;
console.log(`balance = ${joeAccount.getBalance}`);
joeAccount.deposit(1000);
console.log(`balance = ${joeAccount.getBalance}`);
joeAccount.withdraw(2000);
console.log(`balance = ${joeAccount.getBalance}`);
// console.log(`interst earned = ${joeAccount.calculateInterest()}`);                   // should cause a access error (comment out this line)
console.log(`balance(+interest) = ${joeAccount.getBalancePlusInterest()}`);
console.log(joeAccount.print());

let maryAccount = new BankAccount('IE64BOFI90583887654321','Mary Bloggs');
console.log(`balance = ${maryAccount.getBalance}`);
