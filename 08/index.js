const enderecos = [
  { cep: 00111222, rua: "Rua dos Artistas" },
  { cep: 00111333, rua: "Rua Augusta" },
  { cep: 00222444, rua: "Avenida Paralela" },
  { cep: 11222333, rua: "Rua Carlos Gomes" },
];

function buscarRuaPorCep(listaEnderecos, cepBuscado) {
  const enderecoEncontrado = listaEnderecos.find(function(item) {
    return item.cep === cepBuscado;
  });

  if (enderecoEncontrado) {
    console.log(enderecoEncontrado.rua);
  } else {
    console.log("Endereço não encontrado.");
  }
}

buscarRuaPorCep(enderecos, 00222444);
// Imprime: Avenida Paralela.

buscarRuaPorCep(enderecos, 11222333);
// Imprime: Rua Carlos Gomes.