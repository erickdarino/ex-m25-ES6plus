const alunos = [
    { nome: 'Erick', nota: 7 },
    { nome: 'Maria', nota: 4 },
    { nome: 'João', nota: 6 },
    { nome: 'Jaqueline', nota: 9 },
    { nome: 'Paulo', nota: 4 },
    { nome: 'Pedro', nota: 5 },
    { nome: 'Ana', nota: 7 },
    { nome: 'Giovanna', nota: 8 },
    { nome: 'Carla', nota: 10 },
];

const alunosAprovados = alunos.filter(aluno => aluno.nota >= 7);
const alunosReprovados = alunos.filter(aluno => aluno.nota < 7);

const alunosAprovadosNome = alunosAprovados.map(aluno => aluno.nome);
const alunosReprovadosNome = alunosReprovados.map(aluno => aluno.nome);

alunosAprovados.forEach(aluno => console.log(` Notificamos que: o aluno ${aluno.nome} foi aprovado com nota ${aluno.nota}`));
alunosReprovados.forEach(aluno => console.log(` Notificamos que: o aluno ${aluno.nome} foi reprovado com nota ${aluno.nota}`));