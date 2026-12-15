import { BonusAccount } from './class/BonusAccount';
import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
peopleAccount.deposit(50)
peopleAccount.withdraw(60)
peopleAccount.withdraw(20)
console.log(peopleAccount.getName())
console.log(peopleAccount.getBalance())
console.log(peopleAccount)

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.deposit(100)
companyAccount.getLoan(50)
console.log(companyAccount.getName())
console.log(companyAccount.getBalance())
console.log(companyAccount)

const bonusAccount: BonusAccount = new BonusAccount('Milena', 30)
bonusAccount.deposit(200)
console.log(bonusAccount.getName())
console.log(bonusAccount.getBalance())
console.log(bonusAccount)