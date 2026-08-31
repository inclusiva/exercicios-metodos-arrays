const pessoas = [
  {
    nome: "Antonio",
    idade: 30,
    profissao: "Jornalista",
  },
  {
    nome: "Maria",
    idade: 30,
    profissao: "Jornalista",
  },
  {
    nome: "Ana",
    idade: 21,
    profissao: "Programador",
  },
  {
    nome: "Beatriz",
    idade: 20,
    profissao: "Programador",
  },
  {
    nome: "José",
    idade: 32,
    profissao: "Jornalista",
  },
  {
    nome: "Marcos",
    idade: 30,
    profissao: "Programador",
  },
];

const programadoresMaioresDe20 = pessoas.filter(
  pessoa => pessoa.profissao === "Programador" && pessoa.idade > 20
);

const jornalistasMaioresDe30 = pessoas.filter(
  pessoa => pessoa.profissao === "Jornalista" && pessoa.idade > 30
);

const profissionaisJovens = pessoas.filter(
  pessoa =>
    (pessoa.profissao === "Jornalista" || pessoa.profissao === "Programador") &&
    pessoa.idade <= 29
);

console.log("Programadores com mais de 20 anos:", programadoresMaioresDe20.map(p => p.nome).join(', '));
console.log("Jornalistas com mais de 30 anos:", jornalistasMaioresDe30.map(p => p.nome).join(', '));
console.log("Profissionais jovens (até 29 anos):", profissionaisJovens.map(p => p.nome).join(', '));

/* Imprime:
Programadores com mais de 20 anos: Ana, Marcos
Jornalistas com mais de 30 anos: José
Profissionais jovens (até 29 anos): Ana, Beatriz */