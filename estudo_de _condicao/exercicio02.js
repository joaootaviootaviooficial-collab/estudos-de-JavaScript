let peso = Number(prompt("Digite seu peso:"))

let altura = Number(prompt("Digite sua altura:"))

if (altura <= 0 || peso <= 0) {

    console.log("Houve um erro, confira sua altura e seu peso")

} else {

    let imc = peso / (altura * altura)

    if (imc < 18.5) {

        console.log("Abaixo do peso")

    } else if (imc < 24.9) {

        console.log("Peso normal")

    } else if (imc < 29.9) {

        console.log("Sobrepeso")

    } else if (imc < 34.9) {

        console.log("Obesidade grau 1")

    } else if (imc < 39.9) {

        console.log("Obesidade grau 2")

    } else {

        console.log("Obesidade grau 3")

    }
}