import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }
// Os valores do saldos deve ser acrescidos, de acordo com o valor informado para empréstimo
// Apenas contas com o status true podem fazer empréstimo
  getLoan = (value: number): void => {
    this.deposit(value)
    console.log('Voce pegou um empréstimo')
  }
}
