/*
    Podemos descrever objetos em JavaScript usando a notação literal de objetos, que é uma forma concisa de criar objetos.
    A sintaxe básica envolve o uso de chaves `{}` para definir o objeto e pares de chave-valor para definir suas propriedades e
    métodos.
    - Propriedades: são os atributos do objeto, representados por pares de chave-valor.
    - Métodos: são funções associadas ao objeto, que podem ser chamadas para realizar ações específicas.
*/

//Objeto simples
const pessoa = {
    nome: "Maria", // Propriedade
    idade: 30, // Propriedade
};

//Objeto dentro de objeto
const carro = {
    marca: "Toyota", // Propriedade
    modelo: "Corolla", // Propriedade
    ano: 2020, // Propriedade
    ligado: false, // Propriedade
    combustivel: {
        tipo1: "gasolina",
        tipo2: "etanol",
    }
};

//mudar o valor de uma propriedade
carro.ligado = true; // Alterando o valor da propriedade ligado do objeto carro

//Objeto com método
const calculadora = {
    somar: function(a, b) { // Método
        return a + b;
    }
};

console.log("Nome da pessoa:", pessoa.nome); // Acessando propriedade do objeto pessoa
console.log("Marca do carro:", carro.marca); // Acessando propriedade do objeto carro
console.log("Tipo de combustível 1:", carro.combustivel.tipo1); // Acessando propriedade aninhada
console.log("Tipo de combustível 2:", carro.combustivel.tipo2); // Acessando propriedade aninhada
console.log("Resultado da soma:", calculadora.somar(5, 3)); // Chamando método do objeto calculadora

//É possível adicionar propriedades e métodos a um objeto após sua criação, utilizando a notação de ponto ou colchetes.
pessoa.profissao = "Engenheira"; // Adicionando propriedade
console.log("Profissão da pessoa:", pessoa.profissao); // Acessando a nova propriedade

//Array de objetos
const alunos = [
    { nome: "Ana", idade: 20 }, // Objeto 1
    { nome: "Bruno", idade: 22 }, // Objeto 2
    { nome: "Carla", idade: 21 } // Objeto 3
];
console.log("Alunos:", alunos); // Acessando o array de objetos
console.log("Nome do primeiro aluno:", alunos[0].nome); // Acessando propriedade de um objeto específico no array
console.log(`Idade do segundo aluno: ${alunos[1].idade}`); // Acessando propriedade de um objeto específico no array