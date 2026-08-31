const cidades = [
    "Salvador",
    "São Paulo",
    "Brasilia",
    "Recife",
    "Rio de Janeiro",
];

const maiorString = cidades.reduce((maior, atual) => {
    return atual.length > maior.length ? atual : maior;
});

console.log(maiorString);
// Imprime: Rio de Janeiro.