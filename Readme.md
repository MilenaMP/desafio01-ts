# 🏦Dio Bank - Sistema Bancário em TypeScript

Projeto desenvolvido durante a formação [Fullstack TypeScript](https://www.dio.me/curso-typescript) da **DIO**, com o objetivo de praticar os fundamentos da linguagem TypeScript e os conceitos de Programação Orientada a  Objetos (POO).

O projeto consiste em um sistema bancário simples, com diferentes tipos de contas e operaçõesfinaceiras, utilizando conceitos como encapsulamento, herança, abstração e modificadores de acesso.

👩🏽‍💻Desenvolvido a partir do desafio proposto por [Nathally Souza](https://github.com/nathyts).


## 🚀Tecnologias
- **Typescript** - Tipagem estática e desenvolvimento orientado a objetos.
- **Node.js** - Ambiente de execução JavaScript.
- **tsx** - Execução de arquivos TypeScript.

## 💳 Funcionalidades

> O sistema possui três tipos de contas:

- 👤 PeopleAccount: conta de pessoa física, com operações de depósito e saque.

- 🏢 CompanyAccount: conta empresarial, com operações de depósito e empréstimo.

- 🎁 BonusAccount: conta especial que oferece um bônus de R$ 10,00 a cada depósito.

## 💰 Operações bancárias 
- Depósito: adiciona valores ao saldo da conta.
- Saque: permite retirar valores quando a conta está ativa e possui saldo suficiente, conforme a regra implementada.
- Empréstimo: adiciona valores ao saldo de contas empresariais ativas.
- Depósito com bônus: acrescenta R$10,00 ao valor depositado.

## Conceitos de TypeScript e POO aplicados

- Classes e objetos: criação de diferentes tipos de contas bancárias.

- Herança: reutilização das características da classe base DioAccount.

- Abstração: utilização de uma classe abstrata para representar a estrutura básica das contas.

- Encapsulamento: utilização de atributos privados para proteger os dados.

- Readonly: proteção dos atributos name e accountNumber, impedindo sua alteração após a inicialização.

- Métodos: implementação das operações bancárias e consultas de informações.


## 📂 Estrutura do projeto

```text
desafio01/
├── class/
│   ├── BonusAccount.ts
│   ├── CompanyAccount.ts
│   ├── DioAccount.ts
│   └── PeopleAccount.ts
├── node_modules/
├── app.ts
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

## ⚙️ Como executar o projeto

1. Clone o repositório

```bash
git clone https://github.com/MilenaMP/desafio01-ts
```

2. Acesse a pasta do projeto

```bash
cd desafio01-ts
```

3. Instale as dependências

```bash 
npm install
```

4. Execute o projeto

```bash
npm run start:dev
```

Para executar em modo de observação, utilize:

```bash
npm run start:watch
```

## 🎯 Desafios propostos pela DIO

[x] Implementar os métodos de depósito (deposit) e saque (withdraw) na classe DioAccount
  - Os valores dos saldos devem ser alterados, de acordo com o valor informado para depósito
  - Apenas contas com o status true e saldo (balance) maior que o valor solicitado podem fazer saques

[x] Implementar o método de empréstimo (getLoan) na classe CompanyAccount
  - Os valores do saldos deve ser acrescidos, de acordo com o valor informado para empréstimo
  - Apenas contas com o status true podem fazer empréstimo
  
[x] Criar um novo tipo de conta a partir da DioAccount
  - Esta conta não deve receber novos atributos
  - Esta conta terá um método de depósito, que acresce 10 a mais ao valor informado para depósito. (Ex: Um depósito de 100, será de 110 no final)


[x] Todos os atributos de qualquer conta devem ser privados

[x] Os atributos name e accountNumber não podem ser alterados internamente ou externamente

[x] Criar instancias para cada um dos tipos de conta no app.ts e executar os métodos possíveis.

---

### 📚Projeto desenvolvido para fins educacionais, como parte da formação [Fullstack TypeScript da DIO](https://www.dio.me/curso-typescript).