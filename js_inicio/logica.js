//declarar variaveis
let idade = 28;
let nome_sobrenome = "Igor";
let n1 = 10
let n2 = 5

//declarar constantes
const cpf = "000.000.000-00"

//Saida de dados no console
console.log("Olá, mundo")
//alert quebra linha é \n
alert("Mensagem 1 \nQuebra linha")
//document quebra linha é <br>
document.write("Mensagem 2 <br>")
document.write("Bem-vindo, " + nome_sobrenome)
document.write("<br>Sua idade é: " + idade);
//alterar valor da variavel
idade = 29;
document.write("<br> Sua idade é: " + idade);
//tentando alterar o valor da constante(obs: a constante não pode ser alterada)
//cpf = "123.456.789-00"
document.write("<br>" + cpf)

// Operadores Aritméticos (Matemáticos)
//  + soma | - Subt | * Mult | / Div | % resto da Div
document.write("<br><br> --- Matemática --- <br>")
document.write("1 + 1 = " + (1 + 1))
document.write("<br>Soma: " + (n1 + n2))
document.write("<br>Subtração: " + (n1 - n2))
document.write("<br>Multiplicação: " + (n1 * n2))
document.write("<br>Divisão: " + (n1 / n2))
document.write("<br>Resto div: " + (n1 % n2))
document.write("<br>Obs: Os resultados vem do calculo das variveis n1=10 e n2=5.")

