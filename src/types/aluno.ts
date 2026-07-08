
// interface aluno: representa um aluno cfme o schema do banco de dados
export interface Aluno {
    id: number;
    nome: string;
    email: string;
    curso: string | null;
    criado_em: Date;
}