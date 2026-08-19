let nota1=Number(prompt("digite sua Number(primeira nota: "))
let nota2=Number(prompt("digite sua segunda nota: "))
let nota3=Number(prompt("digite sua terceira nota: "))
let frequencia=Number(prompt("digite em porcento a frequancia: "))
let media = (nota1+nota2+nota3)/3
if (media>=7 && frequencia>=75){
    console.log("aprovado")
}else if(media>=5 && frequencia>=75){
    console.log("recuperação")
}else if(media<5){
    console.log("reprovado por nota")
}else if (frequencia<75){
    console.log("reprovado por frequencia")
}