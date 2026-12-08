// 8. Bilheteria do cinema. O ingresso custa R$ 40. Leia idade, se é estudante (s/n) e o dia da semana. Tem meia quem tem menos de 12 anos, 60 ou mais, ou é estudante. Às terças, todos pagam meia. Exiba o valor final.

const ticketPrice = 40
const age = Number(prompt("Idade:"))
const isStudent = prompt("É estudante? (s/n)").toLowerCase()
const weekday = prompt("Dia da semana:").toLowerCase()

const getsHalfPrice =
    age < 12 ||
    age >= 60 ||
    isStudent === "s" ||
    weekday === "terça" ||
    weekday === "terca"

const finalPrice = getsHalfPrice ? ticketPrice / 2 : ticketPrice

console.log(`Valor do ingresso: R$ ${finalPrice.toFixed(2)}`)