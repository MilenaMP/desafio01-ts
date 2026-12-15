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

 //Os valores dos saldos devem ser alterados, de acordo com o valor informado para depósito.
  deposit = (value: number): void => {
    if(this.validateStatus()){
     this.balance += value 
      console.log('Voce depositou')
    }

  }
// Apenas contas com o status true e saldo (balance) maior que o valor solicitado podem fazer saques.
  withdraw = (value: number): void => { 
    if (this.validateStatus() && this.balance > value){
    this.balance -= value 
    console.log('Voce sacou')
    }
    
  }

  getBalance = (): number => {
    return this.balance
  }

  setBalance = (balance: number): void => {
    this.balance = balance
    console.log('Saldo atualizado!')
  }

  getStatus = (): boolean => {
    return this.status
  }

  private validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
