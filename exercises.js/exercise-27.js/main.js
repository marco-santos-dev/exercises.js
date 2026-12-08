// 27. Bateria do celular. A bateria começa em 100%. Leia o consumo por hora e simule a descarga hora a hora. Quando a bateria atingir 15%, ative o modo economia, que reduz o consumo pela metade. Exiba em qual hora o modo economia foi ativado e quantas horas a bateria durou.

const hourlyDrain = Number(prompt("Consumo da bateria por hora (%):"))

let battery = 100
let hours = 0
let powerSavingEnabled = false
let activationHour = null

if (hourlyDrain <= 0 || hourlyDrain > 100 || !Number.isFinite(hourlyDrain)) {
    console.log("Consumo inválido.")
} else {
    while (battery > 0) {
        hours++

        const currentDrain = powerSavingEnabled
            ? hourlyDrain / 2
            : hourlyDrain

        battery -= currentDrain;

        if (battery <= 15 && !powerSavingEnabled) {
            powerSavingEnabled = true
            activationHour = hours
            console.log(`Modo economia ativado na hora ${activationHour}.`)
        }

        if (battery < 0) {
            battery = 0
        }

        console.log(`Hora ${hours}: ${battery.toFixed(2)}% de bateria`)
    }

    console.log(`O celular durou ${hours} hora(s).`)
}