const livros = ['Guerra e Paz', 'A Montanha Mágica', 'Cem Anos de Solidão', 'Dom Quixote', 'A Divina Comédia'];
const nomeDoLivro = "Dom Quixote";

function posicaoLivro(listaLivros, livroBuscado) {
const indice = listaLivros.indexOf(livroBuscado);

  if (indice !== -1) {
    const posicao = indice + 1;
    console.log(`O livro está na posição ${posicao}`);
  } else {
    console.log(`Livro "${livroBuscado}" não encontrado na estante.`);
  }
}

posicaoLivro(livros, nomeDoLivro);

// Imprime: O livro está na posição 4.

const nomeDoLivro2 = "A Montanha Mágica";

function posicaoLivro(listaLivros, livroBuscado) {
const indice = listaLivros.indexOf(livroBuscado);

  if (indice !== -1) {
    const posicao = indice + 1;
    console.log(`O livro está na posição ${posicao}`);
  } else {
    console.log(`Livro "${livroBuscado}" não encontrado na estante.`);
  }
}

posicaoLivro(livros, nomeDoLivro2);

// Imprime: O livro está na posição 2. 