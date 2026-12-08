// 30. Máquina de salgadinhos. A máquina possui: A1 Água R$ 3,50 (estoque 3); A2 Refrigerante R$ 6,00 (estoque 2); B1 Salgadinho R$ 7,50 (estoque 2); B2 Chocolate R$ 5,00 (estoque 1). O programa deve continuar até o usuário digitar "sair". O cliente escolhe o produto, insere dinheiro até cobrir o preço, recebe o troco e o estoque é atualizado. Produtos esgotados não podem ser vendidos. Ao encerrar, exiba o faturamento e a quantidade de vendas.

const products = {
    A1: { name: "Água", price: 3.50, stock: 3 },
    A2: { name: "Refrigerante", price: 6.00, stock: 2 },
    B1: { name: "Salgadinho", price: 7.50, stock: 2 },
    B2: { name: "Chocolate", price: 5.00, stock: 1 }
}

let totalRevenue = 0
let salesCount = 0

while (true) {
    console.log("===== MÁQUINA DE SALGADINHOS =====")
    console.log("A1 - Água: R$ 3,50")
    console.log("A2 - Refrigerante: R$ 6,00")
    console.log("B1 - Salgadinho: R$ 7,50")
    console.log("B2 - Chocolate: R$ 5,00")
    console.log("Digite 'sair' para encerrar.")

    const productCode = prompt("Escolha o produto:").toUpperCase()

    if (productCode === "SAIR") {
        break
    }

    let selectedProduct;

    switch (productCode) {
        case "A1":
            selectedProduct = products.A1
            break
        case "A2":
            selectedProduct = products.A2
            break
        case "B1":
            selectedProduct = products.B1
            break
        case "B2":
            selectedProduct = products.B2
            break
        default
            console.log("Código de produto inválido.")
            continue
    }

    if (selectedProduct.stock <= 0) {
        console.log("Produto esgotado.")
        continue
    }

    console.log(`Produto escolhido: ${selectedProduct.name}`)
    console.log(`Preço: R$ ${selectedProduct.price.toFixed(2)}`)

    let insertedMoney = 0

    while (insertedMoney < selectedProduct.price) {
        const moneyInput = Number(
            prompt(
                `Insira o dinheiro. Falta R$ ${(selectedProduct.price - insertedMoney).toFixed(2)}:`
            )
        )

        if (!Number.isFinite(moneyInput) || moneyInput <= 0) {
            console.log("Valor inválido. Insira um valor positivo.")
            continue
        }

        insertedMoney += moneyInput
        console.log(`Total inserido: R$ ${insertedMoney.toFixed(2)}`)
    }

    const change = insertedMoney - selectedProduct.price

    selectedProduct.stock--
    totalRevenue += selectedProduct.price
    salesCount++

    console.log("Compra realizada com sucesso!")
    console.log(`Produto: ${selectedProduct.name}`)
    console.log(`Troco: R$ ${change.toFixed(2)}`)
}

console.log("===== FECHAMENTO DA MÁQUINA =====")
console.log(`Quantidade de vendas: ${salesCount}`)
console.log(`Faturamento total: R$ ${totalRevenue.toFixed(2)}`)