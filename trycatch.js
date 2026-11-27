/*
    try / catch é uma estrutura de tratamento de erros em JavaScript que
    permite "tentar" executar um código arriscado dentro do try e, se algo falhar, "capturar"
    o erro no catch para lidar com ele sem derrubar o programa inteiro.
*/

function converterConfiguracao(textoJson) {
  try {
    // 1. Tenta transformar texto em objeto JavaScript
    const config = JSON.parse(textoJson);

    if (!config.tema) {
      // 2. Lança um erro se faltar um campo obrigatório
      throw new Error("A propriedade 'tema' é obrigatória.");
    }

    return config;
  } catch (erro) {
    // 3. Captura JSON malformado ou o erro lançado acima
    console.warn("Falha ao ler configuração:", erro.message);
    return { tema: "claro" }; // Valor padrão de fallback seguro
  } finally {
    // 4. Sempre executado no encerramento
    console.log("Verificação de configuração finalizada.");
  }
}

console.log(converterConfiguracao('{"tema": "escuro"}')); // { tema: "escuro" }
console.log(converterConfiguracao("json-invalido"));      // Fallback: { tema: "claro" }