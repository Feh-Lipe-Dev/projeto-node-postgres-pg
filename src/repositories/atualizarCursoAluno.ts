import { pool } from '../config/db';
import { Aluno } from '../types/aluno';

async function atualizarCursoAluno(id: number, curso: string): Promise<Aluno | null> {
    const sql = 'UPDATE alunos SET curso = $1 WHERE id = $2 RETURNING id, nome, curso';
    const result = await pool.query(sql, [curso, id]);
    return result.rows[0] ?? null;
}

const alunoId: number = 13;
const cursoNovo: string = 'ui/ux design';
atualizarCursoAluno(alunoId, cursoNovo).then(alunoAtualizado => {
    try {
        if (alunoAtualizado) {
            console.log('Aluno atualizado com sucesso!');
            console.log(`id: ${alunoAtualizado.id}, nome: ${alunoAtualizado.nome}, curso: ${alunoAtualizado.curso}`);
        } else {
            console.log('⚠️  AVISO: Aluno não encontrado para atualização do email. ID:', alunoId);
        }
    } catch (err) {
        console.error('Erro ao atualizar aluno:', err);
    } finally {
        pool.end();
    }
})
