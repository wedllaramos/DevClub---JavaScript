/*
    Operadores.js
    Este arquivo contém exemplos de operadores em JavaScript
    Operadores são símbolos que realizam operações em valores e variáveis.
    Eles podem ser aritméticos, 
    de comparação,
    lógicos,
    entre outros.
*/

// Comparação estrita vs. frouxa
console.log("5" === 5); // false (string vs number)
console.log("5" == 5);  // true  (converteu tipos)

// Lógicos e ?? (coalescência nula)
const pontos = 0;
console.log(pontos || 100); // 100 (pois 0 é false no ||)
console.log(pontos ?? 100); // 0   (pois 0 não é null nem undefined)

// Encadeamento opcional (?.) e Ternário (? :)
const cliente = { nome: "Marina" };
const cidade = cliente.endereco?.cidade ?? "Não informada";
const statusVip = cidade !== "Não informada" ? "Cadastro completo" : "Falta endereço";

console.log(cidade);    // "Não informada"
console.log(statusVip); // "Falta endereço"