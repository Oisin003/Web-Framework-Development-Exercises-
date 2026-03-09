export class BankAccount {
    iban: String;
    customername: String;
    balance: number;
    interestRate: number;

    constructor(iban: String, customername: String, balance: number = 0) {
        this.iban = iban;
        this.customername = customername;
        this.balance = balance;
        this.interestRate = 0.10;
    }

    get getBalance(){
        return this.balance;
    }

    set setBalance(balance: number){
        this.balance=balance;
    }

     deposit(amount:number){
        this.balance = this.balance + amount;
    }

     withdraw(amount:number){
        this.balance = this.balance - amount;
    }

    get getIBAN(){
        return this.iban;
    }

    get getCustomerName(){
        return this.customername;
    }

    private calculateInterest(){
        return this.balance * this.interestRate;
    }

    print(){
        return `IBAN: ${this.iban}, Customer: ${this.customername}, Balance: ${this.balance}`;
    }

    getBalancePlusInterest(){
        return this.balance + this.calculateInterest();
    }
}

// let joeAccount = new BankAccount('IE64BOFI90583812345678','Joe Bloggs',1000);
// console.log(`IBAN = ${joeAccount.getIBAN}`);
// console.log(`customername = ${joeAccount.getCustomerName}`);
// console.log(`balance = ${joeAccount.getBalance}`);

// joeAccount.setBalance = 2000;
// console.log(`balance = ${joeAccount.getBalance}`);
// joeAccount.deposit(1000);
// console.log(`balance = ${joeAccount.getBalance}`);
// joeAccount.withdraw(2000);
// console.log(`balance = ${joeAccount.getBalance}`);
// // console.log(`interst earned = ${joeAccount.calculateInterest()}`);                   // should cause a access error (comment out this line)
// console.log(`balance(+interest) = ${joeAccount.getBalancePlusInterest()}`);
// console.log(joeAccount.print());

// let maryAccount = new BankAccount('IE64BOFI90583887654321','Mary Bloggs');
// console.log(`balance = ${maryAccount.getBalance}`);
