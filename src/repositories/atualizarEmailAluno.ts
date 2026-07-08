import { pool } from '../config/db';
import { Aluno } from '../types/aluno';

async function atualizarEmailAluno(id: number, email: string): Promise<Aluno | null> {
    const sql = 'UPDATE alunos SET email = $1 WHERE id = $2 RETURNING id, nome, email';
    const result = await pool.query(sql, [email, id]);
    return result.rows[0] ?? null;
}

const alunoId = 1;
const novoEmail = 'feh-lipe@gmail.com';
atualizarEmailAluno(alunoId, novoEmail).then(alunoAtualizado => {
    try {
        if (alunoAtualizado) {
            console.log('Aluno atualizado com sucesso!');
            console.log(`id: ${alunoAtualizado.id}, nome: ${alunoAtualizado.nome}, email: ${alunoAtualizado.email}`);
        } else {
            console.log('⚠️  AVISO: Aluno não encontrado para atualização do email. ID:', alunoId);
        }
    } catch (err) {
        console.error('Erro ao atualizar aluno:', err);
    } finally {
        pool.end();
    }
})
