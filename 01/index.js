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

const frutasB = ['Banana', 'Maçã', 'Abacaxi', 'Pêra', 'Uva'];

const novasFrutas = [...frutas.slice(1, -1), 'Melão'];

console.log(novasFrutas);

// Imprime: [ 'Maçã', 'Abacaxi', 'Pêra', 'Melão' ].
