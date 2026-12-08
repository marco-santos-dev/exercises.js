// 19. Conta de luz. Leia o consumo em kWh e a bandeira tarifária (verde, amarela, vermelha1 ou vermelha2). O valor base é R$ 0,80 por kWh. Adicione R$ 0,02 na amarela, R$ 0,04 na vermelha1 e R$ 0,08 na vermelha2 por kWh. Exiba o valor total.

const energyConsumption = Number(prompt("Consumo de energia (kWh):"))
const tariffFlag = prompt("Bandeira tarifária (verde/amarela/vermelha1/vermelha2):").toLowerCase()

let additionalCost = 0

switch (tariffFlag) {
    case "verde":
        additionalCost = 0
        break
    case "amarela":
        additionalCost = 0.02
        break
    case "vermelha1":
        additionalCost = 0.04
        break
    case "vermelha2":
        additionalCost = 0.08
        break
    default:
        console.log("Bandeira tarifária inválida")
}

if (["verde", "amarela", "vermelha1", "vermelha2"].includes(tariffFlag)) {
    const totalCost = energyConsumption * (0.80 + additionalCost)
    console.log(`Total da conta: R$ ${totalCost.toFixed(2)}`)
}