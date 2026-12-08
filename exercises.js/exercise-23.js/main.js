// 23. Análise de frase. Leia uma frase e conte quantas vogais, consoantes, espaços e números existem nela. Utilize for e switch para classificar as vogais.

const phrase = prompt("Digite uma frase:").toLowerCase()

let vowelCount = 0
let consonantCount = 0
let spaceCount = 0
let numberCount = 0

for (let index = 0; index < phrase.length; index++) {
    const character = phrase[index]

    switch (character) {
        case "a":
        case "á":
        case "à":
        case "ã":
        case "â":
        case "e":
        case "é":
        case "ê":
        case "i":
        case "í":
        case "o":
        case "ó":
        case "ô":
        case "õ":
        case "u":
        case "ú":
            vowelCount++
            break

        case " ":
            spaceCount++
            break

        default:
            if (character >= "0" && character <= "9") {
                numberCount++
            } else if (character >= "a" && character <= "z") {
                consonantCount++
            }
    }
}

console.log(`Vogais: ${vowelCount}`)
console.log(`Consoantes: ${consonantCount}`)
console.log(`Espaços: ${spaceCount}`)
console.log(`Números: ${numberCount}`)