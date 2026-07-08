import { pool } from './config/db';
import { Aluno } from './types/aluno';
//import { buscarAlunosPorCurso } from './repositories/alunoRepository';

async function main() {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log('Conexão com o BD estabelecida com sucesso!');
        console.log(result.rows[0]);
    } catch (err) {
        console.error('Erro ao conectar no banco:', err);
    }
    await pool.end();
}

main();
