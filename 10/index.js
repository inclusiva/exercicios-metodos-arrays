const numeros = [1, 98, -76, 0, 12, 19, 5, 60, 44];

const numerosPares = numeros.filter(function(numero) {
  return numero % 2 === 0;
});

console.log(numerosPares);

// Imprime: [ 98, -76, 0, 12, 60, 44 ].