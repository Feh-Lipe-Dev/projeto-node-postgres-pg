import { pool } from '../config/db';
import { Aluno } from '../types/aluno';

export async function buscarAlunoPorId(id: number): Promise<Aluno | null> {
    const sql = 'SELECT * FROM alunos WHERE id = $1';
    const result = await pool.query(sql, [id]);
    return result.rows[0] ?? null;
}

const alunoId = 12;

buscarAlunoPorId(alunoId).then(aluno => {
    try {
        if (aluno) {
            console.log('Aluno encontrado:', aluno);
        }
        else {
            console.log('⚠️  AVISO: Aluno não encontrado.');
        }
    } catch (err) {
        console.error('Erro ao buscar aluno por ID:', err);
    } finally {
        pool.end();
    }
})


