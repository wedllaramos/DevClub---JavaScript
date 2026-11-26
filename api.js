//API
//consumindo API no JavaScript
//fetch é uma função nativa do JavaScript que permite fazer requisições HTTP para obter recursos de um servidor.
//Ela retorna uma Promise que resolve para a Response da requisição.

/*fetch('https://jsonplaceholder.typicode.com/posts') // Fazendo uma requisição GET para a API
    .then(response => response.json()) // Convertendo a resposta para JSON
    .then(data => {
        console.log(data);
    });
*/
const URL = 'https://dummyjson.com/products';

async function chamarApi(){
    const resp = await fetch(URL);
    if (resp.status === 200) {
        const obj = await resp.json();
        console.log(obj.products[0]); // Exibindo o primeiro produto do array de produtos
    }
}

chamarApi();

