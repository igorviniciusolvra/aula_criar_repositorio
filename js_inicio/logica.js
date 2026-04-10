//declarar variaveis
let idade = 28;
let nome_sobrenome = "Igor";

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
cpf = "123.456.789-00"
document.write("<br>" + cpf)
