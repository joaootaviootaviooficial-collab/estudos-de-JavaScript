let salario = 2500
let horasExtras = 12
let valorHoraExtra = 25
let desconto = 8
let valor_total_hora_extras=(horasExtras*valorHoraExtra)
let salario_bruto= (valor_total_hora_extras+salario)
let valor_total_desconto=(salario_bruto*(desconto/100))
let salario_final= (salario_bruto-valor_total_desconto)
console.log(`
Salário normal: R$${salario}
Horas extras: R$${valor_total_hora_extras}
Salário bruto: R$${salario_bruto}
Desconto: R$${valor_total_desconto}
Salário final: R$${salario_final}
`)