const frutas = ["Manga", "UVA", "abacaxi", "banaNA", "MAçã"];

const frutasMaiusculasComIndice = frutas.map(function(fruta, indice) {
  return `${indice} - ${fruta.toUpperCase()}`;
});

console.log(frutasMaiusculasComIndice.join(', '));

// Imprime: 0 - MANGA, 1 - UVA, 2 - ABACAXI, 3 - BANANA, 4 - MAÇÃ.

// OUTRO EXEMPLO 
const frutas2 = ["Manga", "UVA", "abacaxi", "banaNA", "MAçã"];

const frutasFormatadas = frutas2.map(function(fruta, indice) {
  const frutaFormatada = fruta.toUpperCase();
  return `${indice} - ${frutaFormatada}`;
});

console.log(frutasFormatadas.join(', '));
// Imprime: 0 - MANGA, 1 - UVA, 2 - ABACAXI, 3 - BANANA, 4 - MAÇÃ.