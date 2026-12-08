// 17. Rastreio do delivery. Leia a letra do status: P = Pendente, A = Aceito, S = Saiu para entrega, E = Entregue, C = Cancelado. Exiba o status e se o pedido ainda pode ser cancelado (só em P e A). Use cases agrupados.

const orderStatus = prompt("Status do pedido (P/A/S/E/C):").toUpperCase()

switch (orderStatus) {
    case "P":
        console.log("Pendente")
        console.log("O pedido pode ser cancelado")
        break

    case "A":
        console.log("Aceito")
        console.log("O pedido pode ser cancelado")
        break

    case "S":
        console.log("Saiu para entrega")
        console.log("O pedido não pode mais ser cancelado")
        break

    case "E":
        console.log("Entregue")
        console.log("O pedido não pode mais ser cancelado")
        break

    case "C":
        console.log("Cancelado")
        console.log("O pedido não pode mais ser cancelado")
        break

    default:
        console.log("Status inválido")
}
