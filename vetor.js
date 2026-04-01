const alunos = [ //Create
  { id: 1, nome: "Ana" },
  { id: 2, nome: "Carlos" },
  { id: 3, nome: "Marcos" }
]

console.log(alunos); //Read

//trabalha com o objeto        //para servir para o update
const aluno = alunos.find( a => a.id ===2) 
console.log(aluno);

//trabalha com a posição //servir para o delete
const indice = alunos.findIndex(a => a.id ===2)
console.log(indice);


alunos.splice(indice, 1)
console.log(alunos);