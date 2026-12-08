// 2. Bilhete Único. Leia o saldo do cartão. A tarifa é R$ 5,00
// Exiba quantas viagens o saldo cobre e quanto sobra.

let budget = Number(prompt("Saldo do cartão:"))
let trips = Math.floor(budget / 5)
let leftover = budget % 5

console.log(`Viagens: ${trips}`)
console.log(`Saldo restante: R$ ${leftover.toFixed(2)}`)