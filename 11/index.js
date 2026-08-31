const nomes = [
  "Maria",
  "João",
  "José",
  "Antonio",
  "Beatriz",
  "Camila",
  "amanda",
];

const nomesComA = nomes.filter(nome => nome.toLowerCase().startsWith('a'));

console.log(nomesComA);
//Imprime: ['Antonio', 'amanda'].

// OUTRO EXEMPLO 

const nomes2 = [
  "Maria",
  "João",
  "José",
  "Antonio",
  "Beatriz",
  "Camila",
  "amanda",
];
const nomesComA2 = [];

for(const nome of nomes2) {
	if(nome[0].toLowerCase() === "a") {
	nomesComA2.push(nome);
	}
}
console.log("Nomes com A: ", nomesComA2);

// Imprime: Nomes com A:  [ 'Antonio', 'amanda' ].
