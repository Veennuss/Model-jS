let alunos = [ 
]

function listar() {
  return alunos
}

function adicionar(nome, idade) {
  const NovoAluno = {
    id: alunos.length + 1,
    nome,
    idade
  }
  alunos.push(NovoAluno);
}
function update(id, nome, idade) {
    const aluno = alunos.find(a => a.id === id); 
    if (aluno) {
        aluno.nome = nome;  // Esta linha "salva" o novo nome
        aluno.idade = idade; // Esta linha "salva" a nova idade
    } else {
        console.log("Aviso: Aluno com ID " + id + " não encontrado para atualizar.");
    }
}
function remover(id) {
  const indice = alunos.findIndex(a => a.id === id);
  if (indice !== -1) {
    alunos.splice(indice, 1);
    return "Aluno removido com sucesso!";
  }
  return "Aluno não encontrado.";
}
module.exports = { listar, adicionar, update, remover }