// 14. Entrada à prova de erro. Leia um valor com prompt() e trate cada caso: usuário clicou em Cancelar (null): Operação cancelada; campo vazio (""): Nada foi digitado; não é número: Valor inválido; número: exiba o dobro dele. Teste == e === com null e escreva num comentário o que mudou.

const userInput = prompt("Digite um valor:")

if (userInput === null) {
    console.log("Operação cancelada")
} else if (userInput === "") {
    console.log("Nada foi digitado")
} else if (isNaN(Number(userInput))) {
    console.log("Valor inválido")
} else {
    const number = Number(userInput)
    console.log(`Dobro: ${number * 2}`)
}

// Testando == e === com null:
console.log(null == undefined)  // true
console.log(null === undefined) // false

// == permite conversão de tipo em algumas comparações.
// === compara o valor e o tipo, sem conversão.