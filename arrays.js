/*
Em JavaScript, os arrays ganham superpoderes porque eles são dinâmicos (podem crescer e mudar de tamanho à vontade)
e vêm com dezenas de métodos nativos extremamente úteis.
*/

const linguagens = ["JavaScript", "Python", "Java", "C++", "Ruby"]; // Array de strings

console.log(linguagens[0]); // Acessando o primeiro elemento do array
console.log(linguagens.length); // Obtendo o tamanho do array

// Adicionando elementos ao final do array
linguagens.push("Go");
console.log(linguagens); // Exibindo o array atualizado

// Removendo o último elemento do array
linguagens.pop();
console.log(linguagens); // Exibindo o array atualizado

// Adicionando elementos ao início do array
linguagens.unshift("C#");
console.log(linguagens); // Exibindo o array atualizado

// Removendo o primeiro elemento do array
linguagens.shift();
console.log(linguagens); // Exibindo o array atualizado

const carrinho = [
    { nome: "Camisa", preco: 50, ativo: true }, // Objeto 1
    { nome: "Calça Jeans", preco: 120, ativo: false }, // Objeto 2
    { nome: "Tênis Esportivo", preco: 250, ativo: true }, // Objeto 3
    { nome: "Jaqueta", preco: 200, ativo: true }, // Objeto 4
    { nome: "Boné", preco: 30, ativo: false } // Objeto 5
];
console.log(carrinho); // Exibindo o array de objetos

// Usando o método map para criar um novo array com os nomes dos produtos em maiúsculas
const nomesProdutos = carrinho.map(produto => produto.nome.toUpperCase()); // Criando um novo array com os nomes dos produtos em maiúsculas
console.log(nomesProdutos); // Exibindo o novo array de nomes dos produtos

// Usando o método filter para criar um novo array com os produtos que estão ativos
const produtosAtivos = carrinho.filter(produto => produto.ativo); // Filtrando apenas os produtos ativos
console.log(produtosAtivos); // Exibindo o array de produtos ativos

// Usando o método reduce para calcular o preço total dos produtos no carrinho
const precoTotal = carrinho.reduce((total, produto) => total + produto.preco, 0); // Calculando o preço total dos produtos no carrinho
console.log("Preço total do carrinho:", precoTotal); // Exibindo o preço total do carrinho

// Usando o método find para encontrar o primeiro produto com preço maior que 200
const produtosCaros = carrinho.find(produto => produto.preco > 200); // Encontrando o primeiro produto com preço maior que 200
console.log("Primeiro produto caro encontrado:", produtosCaros); // Exibindo o produto caro encontrado

// Usando o método find para encontrar um usuário específico em um array de objetos
const usuarios = [
        { id: 1, nome: "Alice", cargo: "Desenvolvedora" },
        { id: 2, nome: "Bob", cargo: "Designer" },
        { id: 3, nome: "Beatriz", cargo: "Gerente" }
    ];

const usuarioEncontrado = usuarios.find(usuario => usuario.nome === "Beatriz"); // Encontrando o usuário com nome "Beatriz"
    if (usuarioEncontrado) {
        console.log("Usuário encontrado:", usuarioEncontrado); // Exibindo o usuário encontrado
    } else {
        console.log("Usuário não encontrado."); // Exibindo mensagem de usuário não encontrado
    }
// Usando o método findIndex para encontrar a posição de um usuário específico em um array de objetos
const posicaoUsuario = usuarios.findIndex(usuario => usuario.nome === "Alice"); // Encontrando o índice do usuário com nome "Alice"
    console.log("Posição do usuário Alice:", posicaoUsuario); // Exibindo a posição do usuário encontrado

// Usando o método some para verificar se existe algum produto com preço maior que 200
const existeProdutoCaro = carrinho.some(produto => produto.preco > 200);
    console.log("Existe algum produto caro?", existeProdutoCaro); // Exibindo se existe algum produto caro

// Usando o método every para verificar se todos os produtos estão ativos
const todosProdutosAtivos = carrinho.every(produto => produto.ativo);
    console.log("Todos os produtos estão ativos?", todosProdutosAtivos); // Exibindo se todos os produtos estão ativos