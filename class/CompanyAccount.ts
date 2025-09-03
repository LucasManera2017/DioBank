import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (loan: number): void => {
    if(this.validateStatus()){
      let balance = this.getBalance() 
      balance += loan
      let name = this.getName()
      console.log(`${name} pegou um empréstimo de ${loan}`)
    }
  }
}