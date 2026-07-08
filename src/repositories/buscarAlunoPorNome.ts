import { Aluno } from '../types/aluno';
import { pool } from '../config/db';

// query parametrizada para evitar SQL Injection
// $1 -> representa o primeiro parâmetro passado para a query
export async function buscarAlunoPorNome(nome: string): Promise<Aluno | null> {
    const sql = 'SELECT * FROM alunos WHERE nome = $1';
    const result = await pool.query(sql, [nome]);
    return result.rows[0] ?? null;
}

const nome: string = 'Abraão';
buscarAlunoPorNome(nome).then(aluno => {
    try {
        if (aluno) {
            console.log('Aluno encontrado:', aluno);
        } else {
            console.log('⚠️  Aviso: Nenhum aluno encontrado com o nome fornecido.');
        }
    } catch (err) {
        console.error('Erro ao buscar aluno por nome:', err);
    } finally {
        pool.end();
    }
})
