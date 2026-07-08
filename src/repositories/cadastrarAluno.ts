import { pool } from '../config/db';

// transação de cadastro de aluno
// BEGIN, COMMIT, ROLLBACK
async function cadastrarAluno(nome: string, email: string, curso: string): Promise<void> {
    const client = await pool.connect(); // obter uma conexão do pool
    try {
        await client.query('BEGIN'); // iniciar a transação
        const sql = 'INSERT INTO alunos (nome, email, curso) VALUES ($1, $2, $3)';
        await client.query(sql, [nome, email, curso]);
        await client.query('COMMIT'); // confirmar a transação
        console.log('Aluno cadastrado com sucesso!');
    } catch (err) {
        await client.query('ROLLBACK'); // desfazer a transação em caso de erro
        console.error('Erro ao cadastrar aluno:', err);
    } finally {
        client.release(); // liberar a conexão de volta para o pool
    }
    mostrarAlunoCadastrado();
}

async function mostrarAlunoCadastrado(): Promise<void> {
    const result = await pool.query('SELECT * FROM alunos ORDER BY id DESC LIMIT 1')
    console.log(result.rows[0]);
    pool.end();
}

//ui/ux design
//back-end node.js
cadastrarAluno('Adael Maia', 'maia-filho@terra.com.br', 'back-end node.js').then(() => {
    mostrarAlunoCadastrado();
})
