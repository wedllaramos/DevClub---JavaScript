/*

THIS

this em inglês significa esta => 

No JavaScript, o this faz referência:

Node => module.exports
Web => window

Escopo:
    => Global -> Quando começamos a escrever nossa aplicação.
        No contexto global, o this faz referência ao objeto global,
        que é o objeto window no navegador de internet ou ao objeto global no Node.js.

    => Local -> Por xemplo, dentro de uma função!

*/

const person = {
    name: "Wedlla",
    age: 31,
    talk: function() {
        console.log(this.name)
    }
}

person.talk()

const pessoa = require("./pessoa");

console.log(pessoa.nome); // Taciana
pessoa.falar();           // Olá, eu sou Taciana