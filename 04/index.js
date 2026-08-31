const usuarios = [
    {
        nome: "João",
        pets: ["Max"],
    },
    {
        nome: "Ana",
        pets: ["Pingo", "Lulu"],
    },
    {
        nome: "Beatriz",
        pets: ["Lessie"],
    },
    {
        nome: "Carlos",
        pets: ["Farofa", "Salsicha", "Batata"],
    },
    {
        nome: "Antonio",
        pets: ["Naninha"],
    },
]

function EncontroDonoPet(listaUsuarios, nomeDoPet) {
const usuarioEncontrado = listaUsuarios.find(usuario => usuario.pets.includes(nomeDoPet));

  if (usuarioEncontrado) {
    console.log(`O dono(a) do(a) ${nomeDoPet} é o(a) ${usuarioEncontrado.nome}.`);
  } else {
    console.log(`Que pena ${nomeDoPet}, não encontramos seu dono(a).`);
  }
}

EncontroDonoPet(usuarios, "Max");
// Imprime: O dono(a) do(a) Max é o(a) João.

EncontroDonoPet(usuarios, "Mel");
// Imprime: Que pena Mel, não encontramos seu dono(a).