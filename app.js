const alunoModel = require("./models/alunoModel")

alunoModel.adicionar("Marcos", 30)
alunoModel.adicionar("Ana", 22)
alunoModel.adicionar("Ruan", 32 )

console.log("ALUNOS")
console.log(alunoModel.listar())
console.log("REMOVENDO ALUNO")
alunoModel.remover(2)
console.log(alunoModel.listar())
console.log("Atualizando")
alunoModel.update(3, "Ruan da Costa", 33)
console.log(alunoModel.listar())