// LETRA A) FUNÇÃO AGENDAR PACIENTE 
const pacientes = ['José', 'Pedro', 'Maria', 'João', 'Ana', 'Bárbara', 'Joana'];

function agendarPaciente(filaDePacientes, novoPaciente) {
  filaDePacientes.push(novoPaciente);
  return filaDePacientes;
}

agendarPaciente(pacientes, 'Amanda');
console.log("Fila após agendamento:", pacientes.join(', '));

// Imprime: Fila de atendimento com novos pacientes agendados: José, Pedro, Maria, João, Ana, Bárbara, Joana, Amanda.




// LETRA B) FUNÇÃO ATENDER PACIENTE
function atenderPaciente(filaDePacientes) {
  const pacienteAtendido = filaDePacientes.shift();
  return pacienteAtendido; 
}

const pacienteAtendido = atenderPaciente(pacientes);

console.log("\nO paciente atendido foi:", pacienteAtendido);
console.log("Fila após atendimento:", pacientes.join(', '));

/* Imprime: 
O paciente atendido foi: José
Fila de atendimento atualizada: Pedro, Maria, João, Ana, Bárbara, Joana */

// LETRA C) FUNÇÃO CANCELAR ATENDIMENTO
function cancelarAtendimento(filaDePacientes, nomePaciente) {
  const index = filaDePacientes.indexOf(nomePaciente);

  if (index !== -1) {
    filaDePacientes.splice(index, 1);
    console.log("\nAtendimento de " + nomePaciente + " cancelado.");
  } else {
    console.log("\nPaciente " + nomePaciente + " não encontrado na fila.");
  }

  return filaDePacientes;
}

cancelarAtendimento(pacientes, 'Pedro');

console.log("Fila de atendimento final atualizada:", pacientes.join(', '));

/* Imprime
Atendimento de Pedro cancelado.
Fila de atendimento final atualizada: Maria, João, Ana, Bárbara, Joana, Amanda */