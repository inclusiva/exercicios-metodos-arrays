const nomes = ['Juninho', 'Vidal', 'Guido', 'Dani', 'Ruli', 'Diego'];
const tamanhoDoGrupo = 4;

const grupo1 = nomes.slice(0,4);
const grupo2 = nomes.slice(4);

console.log("Grupo 01:" , grupo1);
console.log("Grupo 02:" , grupo2);

/* Imprime:
Grupo 01: [ 'Juninho', 'Vidal', 'Guido', 'Dani' ]
Grupo 02: [ 'Ruli', 'Diego' ] */




// OUTRA FORMA DE FAZER
const nomes2 = ['Juninho', 'Vidal', 'Guido', 'Dani', 'Ruli', 'Diego'];
const tamanhoDoGrupo = 4;

function dividirComSplice(lista, tamanho) {
  const copiaNomes = [...lista];
  let numeroGrupo = 1;

  while (copiaNomes.length > 0) {
    const grupo = copiaNomes.splice(0, tamanho);
    console.log(`Grupo ${numeroGrupo}: ${grupo.join(', ')}.`);
    numeroGrupo++;
  }
}

dividirComSplice(nomes2, tamanhoDoGrupo);

/* Imprime:
Grupo 1: Juninho, Vidal, Guido, Dani.
Grupo 2: Ruli, Diego. */