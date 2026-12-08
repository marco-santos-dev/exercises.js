// 16. Status HTTP. Leia um código e exiba o significado: 200, 201, 301, 400, 401, 403, 404, 500. No default, use if para dizer só a categoria (2xx sucesso, 4xx erro do cliente, 5xx erro do servidor).

const statusCode = Number(prompt("Código HTTP:"))

switch (statusCode) {
    case 200:
        console.log("200 - OK")
        break

    case 201:
        console.log("201 - Created")
        break

    case 301:
        console.log("301 - Moved Permanently")
        break

    case 400:
        console.log("400 - Bad Request")
        break

    case 401:
        console.log("401 - Unauthorized")
        break

    case 403:
        console.log("403 - Forbidden")
        break

    case 404:
        console.log("404 - Not Found")
        break

    case 500:
        console.log("500 - Internal Server Error")
        break

    default:
        if (statusCode >= 200 && statusCode < 300) {
            console.log("Sucesso")
        } else if (statusCode >= 400 && statusCode < 500) {
            console.log("Erro do cliente")
        } else if (statusCode >= 500 && statusCode < 600) {
            console.log("Erro do servidor")
        } else {
            console.log("Categoria desconhecida")
        }
}