import { pool } from '../config/db';

async function deletarAluno(id: number): Promise<boolean> {
    const sql = 'DELETE FROM alunos WHERE id = $1';
    const result = await pool.query(sql, [id]);
    return (result.rowCount ?? 0) > 0; // retorna true se algum registro foi deletado, false caso contrário
}

const alunoIdToDelete = 11;
deletarAluno(alunoIdToDelete).then((deleted) => {
    if (deleted) {
        console.log(`Aluno com ID ${alunoIdToDelete} deletado com sucesso!`);
    } else {
        console.log(`⚠️  AVISO: Nenhum aluno encontrado com ID ${alunoIdToDelete}.`);
    }
    pool.end();
})