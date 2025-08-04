process.stdin.setEncoding("utf8");

async function buscaCEP(cep) {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const data = await resposta.json();

  if (data.erro) {
    return null; // CEP inválido
  }

  return {
    cidade: data.localidade,
    estado: data.uf,
    logradouro: data.logradouro,
    bairro: data.bairro,
  };
}
// Solicita o CEP via terminal
console.log("Digite o CEP:");

process.stdin.setEncoding("utf8");
process.stdin.on("data", async (input) => {
  const cep = input.trim();

  try {
    const resultado = await buscaCEP(cep);
    if (!resultado) {
      console.log("❌ CEP inválido. Tente novamente:");
      return; // Não encerra, espera nova entrada
    }
    console.log("\n📍 Resultado:");
    console.log(`Logradouro: ${resultado.logradouro}`);
    console.log(`Bairro: ${resultado.bairro}`);
    console.log(`Cidade: ${resultado.cidade}`);
    console.log(`Estado: ${resultado.estado}`);

    process.exit();
  } catch (err) {
    console.error("❌ Erro ao buscar o CEP:", err.message);
    console.log("Tente novamente:");
    // Não encerra a aplicação
  }
});
