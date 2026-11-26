//função regular com retorno
function somar(a, b) {
    return a + b;
}

console.log(somar(2, 3)); // Exibindo o resultado da função somar no console

//função regular sem retorno
function exibirMensagem() {
    console.log("Esta é uma função sem retorno.");
}

exibirMensagem(); // Chamando a função exibirMensagem

//função anônima atribuída a uma variável
const multiplicar = function(a, b) {
    return a * b;
};
console.log(multiplicar(2, 3)); // Exibindo o resultado da função multiplicar no console

//função arrow com retorno
const dividir = (a, b) => {
    return a / b;
};

console.log(dividir(6, 2)); // Exibindo o resultado da função dividir no console

//função arrow sem retorno
const exibirMensagemArrow = () => {
    console.log("Esta é uma função arrow sem retorno.");
};

exibirMensagemArrow(); // Chamando a função exibirMensagemArrow

//função arrow com retorno implícito
const subtrair = (a, b) => a - b;
console.log(subtrair(5, 3)); // Exibindo o resultado da função subtrair no console

//função que aceita um array como parâmetro e retorna a soma de seus elementos
function somarArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}
console.log(somarArray([1, 2, 3, 4, 5])); // Exibindo o resultado da função somarArray no console