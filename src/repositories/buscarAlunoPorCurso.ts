import { Aluno } from '../types/aluno';
import { pool } from '../config/db';

// query parametrizada para evitar SQL Injection
// $1 -> representa o primeiro parâmetro passado para a query
export async function buscarAlunoPorCurso(curso: string): Promise<Aluno | null> {
    const sql = 'SELECT * FROM alunos WHERE curso = $1';
    const result = await pool.query(sql, [curso]);
    return result.rows[0] ?? null;
}

const curso: string = 'ui/ux design';
buscarAlunoPorCurso(curso).then(aluno => {
    try {
        if (aluno) {
            console.log(`id: ${aluno.id}, nome: ${aluno.nome}, email: ${aluno.email}, curso: ${aluno.curso}, criado_em: ${aluno.criado_em}`);
        } else {
            console.log('⚠️  Aviso: Nenhum aluno encontrado com o email fornecido.');
        }
    } catch (err) {
        console.error('Erro ao buscar aluno por email:', err);
    } finally {
        pool.end();
    }
})
