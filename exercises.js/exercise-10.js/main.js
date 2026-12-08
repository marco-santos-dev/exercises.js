// 10. Margem consignável. Leia o salário e o valor da parcela de um empréstimo. A parcela pode comprometer no máximo 30% do salário. Exiba Aprovado ou Negado e, se negado, qual seria a parcela máxima permitida.

const salary = Number(prompt("Salário (R$):"))
const installment = Number(prompt("Valor da parcela (R$):"))

const maximumInstallment = salary * 0.30

if (installment <= maximumInstallment) {
    console.log("Aprovado")
} else {
    console.log("Negado")
    console.log(`Parcela máxima permitida: R$ ${maximumInstallment.toFixed(2)}`)
}