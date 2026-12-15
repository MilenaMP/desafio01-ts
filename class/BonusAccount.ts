import { DioAccount } from "./DioAccount";
/*
Criar um novo tipo de conta a partir da DioAccount
  - Esta conta não deve receber novos atributos
  - Esta conta terá um método de depósito, que acresce 10 a mais ao valor informado para depósito. (Ex: Um depósito de 100, será de 110 no final)
*/

export class BonusAccount extends DioAccount {

    constructor (name:string, accountNumber: number) {
        super(name, accountNumber)
    }

    deposit = (value: number): void => {
        if (this.getStatus()) { 
            const saldoAtual = this.getBalance()
            const novoSaldo = saldoAtual + value + 10
            this.setBalance(novoSaldo)
            console.log("Você acabou de ganhar um bônus de 10 reais na sua conta")
        } 
    }
}