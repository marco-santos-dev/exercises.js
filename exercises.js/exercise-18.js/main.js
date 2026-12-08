// 18. Casa de câmbio. Leia um valor em reais e o código da moeda (USD, EUR, ARS, JPY). Use cotações fixas e cobre 2% de taxa. Exiba quanto a pessoa recebe.

// Cotações ilustrativas fixas em reais por unidade da moeda.
const exchangeRates = {
    USD: 5.50,
    EUR: 6.00,
    ARS: 0.005,
    JPY: 0.037
};

const amountInReais = Number(prompt("Valor em reais (R$):"))
const currencyCode = prompt("Moeda desejada (USD/EUR/ARS/JPY):").toUpperCase()

if (exchangeRates[currencyCode] === undefined) {
    console.log("Código de moeda inválido")
} else {
    const amountAfterFee = amountInReais * 0.98
    const convertedAmount = amountAfterFee / exchangeRates[currencyCode]

    console.log(`Valor recebido: ${convertedAmount.toFixed(2)} ${currencyCode}`)
}