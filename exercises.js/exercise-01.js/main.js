// 1. Racha da conta. Leia o valor da conta, o número de pessoas e se vai ter os 10% de serviço (s ou n). Exiba quanto cada pessoa paga.
alert("Racha da Conta")

let value = Number(prompt("Qual o valor a ser pago?"))
let division = Number(prompt("O pagamento será dividido em quantas pessoas?"))

value = value / division
alert("Cada pessoa pagará R$" + value.toFixed(2))