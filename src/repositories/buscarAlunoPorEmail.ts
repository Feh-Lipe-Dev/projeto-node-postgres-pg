import { Aluno } from '../types/aluno';
import { pool } from '../config/db';

// query parametrizada para evitar SQL Injection
// $1 -> representa o primeiro parâmetro passado para a query
export async function buscarAlunoPorEmail(email: string): Promise<Aluno | null> {
    const sql = 'SELECT * FROM alunos WHERE email = $1';
    const result = await pool.query(sql, [email]);
    return result.rows[0] ?? null;
}

const email: string = 'feh-aluno@senai.br';
buscarAlunoPorEmail(email).then(aluno => {
    try {
        if (aluno) {
            console.log('Aluno encontrado:', aluno);
        } else {
            console.log('⚠️  Aviso: Nenhum aluno encontrado com o email fornecido.');
        }
    } catch (err) {
        console.error('Erro ao buscar aluno por email:', err);
    } finally {
        pool.end();
    }
})
