import { pool } from '../config/db';
import { Aluno } from '../types/aluno';

async function atualizarNomeAluno(id: number, nome: string): Promise<Aluno | null> {
    const sql = 'UPDATE alunos SET nome = $1 WHERE id = $2 RETURNING id, nome';
    const result = await pool.query(sql, [nome, id]);
    return result.rows[0] ?? null;
}

const alunoId: number = 2;
const novoNome: string = 'Cleia Maia';
atualizarNomeAluno(alunoId, novoNome).then((alunoAtualizado)=>{
    try {
        if(alunoAtualizado) {
            console.log('Aluno atualizdo com sucesso!')
            console.log(`nome : ${alunoAtualizado.nome}, id: ${alunoAtualizado.id}`)
        } else {
            console.log('⚠️  AVISO: Aluno não encontrado para atualização do nome - id:', alunoId);
        }
    } catch (err) {
        console.error('Erro ao atualizar aluno:', err);
    } finally {
        pool.end();
        }
})