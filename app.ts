import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount, OtherPeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log(peopleAccount)
peopleAccount.deposit(100)
const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
console.log(companyAccount)
companyAccount.deposit(200)
companyAccount.getLoan(500)

const otherAccount: OtherPeopleAccount = new OtherPeopleAccount(3, 'Lucas', 30)
console.log(otherAccount)
otherAccount.depositBonus(100)