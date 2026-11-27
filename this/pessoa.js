/*
    No Node.js (usando CommonJS, o padrão dos seus arquivos .js),
    no nível raiz do arquivo (fora de funções e objetos),
    this aponta diretamente para module.exports:
*/

console.log(this === module.exports); // true

this.nome = "Taciana";
this.idade = 32;

this.falar = function () {
    console.log(`Olá, eu sou ${this.nome}`);
};