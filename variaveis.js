/*
Variáveis são espaços na memória do computador que armazenam valores que podem ser alterados durante a execução de um programa.
Elas são fundamentais para a programação, permitindo que os desenvolvedores manipulem dados de forma dinâmica.
    - let: usada para declarar variáveis que podem ter seu valor alterado posteriormente.
    - const: usada para declarar variáveis cujo valor não pode ser alterado após a sua inicialização.
    - var: usada para declarar variáveis com escopo de função, mas é menos recomendada devido a problemas de escopo e hoisting.
*/

let idade = 25; // Declaração de uma variável com let
const nome = "João"; // Declaração de uma constante com const

console.log("Nome:", nome); // Exibe o valor da constante nome
console.log("Idade:", idade); // Exibe o valor da variável idade

/*
    Tipos de dados em JavaScript:
    - String: representa texto, delimitado por aspas simples ou duplas.
    - Number: representa números, tanto inteiros quanto decimais.
    - Boolean: representa valores lógicos, podendo ser true ou false.
    - Undefined: representa uma variável que foi declarada, mas não inicializada.
    - Null: representa a ausência intencional de qualquer valor.
*/

const saudacao = "Olá, mundo!"; // String
const mensagem = 'Eu estou aprendendo JavaScript.'; // String
const pi = 3.14; // Number
const isJavaScriptFun = true; // Boolean
const user = null; // Null
const message = undefined; // Undefined

console.log("Saudação:", saudacao);
console.log("Valor de pi:", pi);
console.log("JavaScript é divertido?", isJavaScriptFun);
console.log("Usuário:", user);
console.log("Mensagem:", message);
console.log(`Mensagem: ${mensagem}`); // Exibe a mensagem usando template literals