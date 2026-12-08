// 3. Tempo de download. Leia o tamanho de um arquivo em GB e a velocidade da internet em Mbps. Exiba o tempo estimado em minutos e segundos. Dica: 1 GB = 8192 Mb.

const fileSizeGb = Number(prompt("Tamanho do arquivo em GB:"))
const internetSpeedMbps = Number(prompt("Velocidade da internet em Mbps:"))

const totalSeconds = (fileSizeGb * 8192) / internetSpeedMbps
const minutes = Math.floor(totalSeconds / 60)
const seconds = Math.round(totalSeconds % 60)

console.log(`Tempo estimado: ${minutes} minuto(s) e ${seconds} segundo(s).`)