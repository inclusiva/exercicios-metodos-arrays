// LETRA A: ORDEM REVERSA DA LISTA
const frutasLista = ['Banana', 'Maçã', 'Abacaxi', 'Pêra', 'Uva'];

for (let i = frutasLista.length - 1; i >= 0; i--) {
  console.log(frutasLista[i]);
}

/* Imprime
Uva
Pêra
Abacaxi
Maçã
Banana */


// OUTRA FORMA DE FAZER, PARA QUE AS FRUTAS FIQUEM EM ORDEM SEM QUEBRAR A LINHA
const frutas = ['Banana', 'Maçã', 'Abacaxi', 'Pêra', 'Uva'];
let frutasInversas = "";

for (let i = frutas.length - 1; i >= 0; i--) {
  frutasInversas += frutas[i];
  
    if (i > 0) {
    frutasInversas += ", ";
  }
}

console.log(frutasInversas);
// Imprime: Uva, Pêra, Abacaxi, Maçã, Banana. 



// OUTRA FORMA DE FAZER USANDO O REVERSE
const frutas2 = ['Banana', 'Maçã', 'Abacaxi', 'Pêra', 'Uva'];
frutas2.reverse();
console.log(frutas2);
// Imprime: [ 'Uva', 'Pêra', 'Abacaxi', 'Maçã', 'Banana' ].





// LETRA B: Remova o primeiro e último item do array original e adicione a fruta `Melão` ao novo array 
const frutasB = ['Banana', 'Maçã', 'Abacaxi', 'Pêra', 'Uva'];
const novasFrutas = [...frutas.slice(1, -1), 'Melão'];
console.log(novasFrutas);
// Imprime: [ 'Maçã', 'Abacaxi', 'Pêra', 'Melão' ].



// Outra forma de fazer usando POP, SHIFT E PUSH
const frutasC = ['Banana', 'Maçã', 'Abacaxi', 'Pêra', 'Uva'];

frutasC.pop();
frutasC.shift();
frutasC.push('Melao');

console.log(frutasC);
// Imprime: [ 'Maçã', 'Abacaxi', 'Pêra', 'Melao' ].