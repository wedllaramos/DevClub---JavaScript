// 1. Declaramos a função com "async"
const buscarDados = async () => {
  try {
    // 2. "await" aguarda a requisição HTTP terminar
    const resposta = await fetch("https://api.exemplo.com/itens");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar os itens");
    }

    // 3. "await" aguarda a conversão da resposta para JSON
    const itens = await resposta.json();
    return itens;
  } catch (erro) {
    // 4. Captura falhas de rede ou erros lançados no bloco try
    console.error("Erro:", erro.message);
  }
};

buscarDados();