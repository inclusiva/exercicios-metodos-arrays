const usuarios = [
  {
    nome: "André",
    idade: 29,
    habilitado: false,
  },
  {
    nome: "Marcos",
    idade: 70,
    habilitado: true,
  },
  {
    nome: "Ana",
    idade: 35,
    habilitado: true,
  },
  {
    nome: "Vinícius",
    idade: 44,
    habilitado: true,
  },
  {
    nome: "Carlos",
    idade: 17,
    habilitado: false,
  },
  {
    nome: "Maria",
    idade: 19,
    habilitado: true,
  },
];

const usuariosFiltrados = usuarios.filter(function(usuario) {
  return usuario.idade >= 18 && usuario.idade <= 65;
});

const todosHabilitados = usuariosFiltrados.every(function(usuario) {
  return usuario.habilitado === true;
});

if (todosHabilitados === false) {
  console.log("Todos precisam estar habilitados.");
} else {
  console.log("Todos passaram no teste.");
}

// Imprime: Todos precisam estar habilitados.

const usuarios2 = [
  {
    nome: "André",
    idade: 29,
    habilitado: true,
  },
  {
    nome: "Marcos",
    idade: 70,
    habilitado: true,
  },
  {
    nome: "Ana",
    idade: 35,
    habilitado: true,
  },
  {
    nome: "Vinícius",
    idade: 44,
    habilitado: true,
  },
  {
    nome: "Carlos",
    idade: 17,
    habilitado: false,
  },
  {
    nome: "Maria",
    idade: 19,
    habilitado: true,
  },
];

const usuariosFiltrados = usuarios2.filter(function(usuario) {
  return usuario.idade >= 18 && usuario.idade <= 65;
});

const todosHabilitados = usuariosFiltrados.every(function(usuario) {
  return usuario.habilitado === true;
});

if (todosHabilitados === false) {
  console.log("Todos precisam estar habilitados.");
} else {
  console.log("Todos passaram no teste.");
}

// Imprime: Todos passaram no teste.