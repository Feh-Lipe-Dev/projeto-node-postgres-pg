import { pool } from '../config/db';
import { Aluno } from '../types/aluno';

async function exibirAlunos(): Promise<Aluno[]> {
    const sql = 'SELECT * FROM alunos ORDER BY id ASC';
    const result = await pool.query(sql);
    return result.rows;
}

export const exibirTodosAlunos = exibirAlunos().then(alunos => {
    try {
        if (alunos.length > 0) {
            console.log(alunos);
        } else {
            console.log('⚠️  Aviso: Nenhum aluno encontrado.');
        } 
    } catch (err) {
            console.error('Erro ao exibir alunos:', err);
        } finally {
            pool.end();
        }
})