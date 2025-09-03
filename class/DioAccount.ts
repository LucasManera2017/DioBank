export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  deposit = (balance: number): void => {
    if(this.validateStatus()){
      this.balance += balance
      console.log(`${this.name} depositou ${balance}`)
    }
  }

  withdraw = (balance: number): void => {
    if(this.validateStatus() && this.balance > balance)
      this.balance -= balance
    console.log(`${this.name} sacou ${balance}`)
  }

  getBalance = (): number => {
    return this.balance
  }

   validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}