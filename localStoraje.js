/*
    LocalStorage.js
    Este arquivo contém exemplos de uso do LocalStorage em JavaScript
    LocalStorage é uma API que permite armazenar dados no navegador do usuário
    de forma persistente, mesmo após o fechamento da aba ou do navegador.
*/

// 1. Salvando e lendo uma string simples
localStorage.setItem("tema", "escuro");
const temaSalvo = localStorage.getItem("tema"); // "escuro"

// 2. Salvando um objeto ou array com JSON.stringify()
const carrinho = [
  { id: 1, nome: "Teclado", qtd: 1 },
  { id: 2, nome: "Mouse", qtd: 2 }
];
localStorage.setItem("carrinho", JSON.stringify(carrinho));

// 3. Lendo e convertendo de volta com JSON.parse() (com fallback seguro)
const rawCarrinho = localStorage.getItem("carrinho");
const carrinhoRecuperado = rawCarrinho ? JSON.parse(rawCarrinho) : [];

console.log(carrinhoRecuperado[0].nome); // "Teclado"

// 4. Removendo um item ou limpando tudo
localStorage.removeItem("tema");
// localStorage.clear(); // apaga tudo do domínio atual