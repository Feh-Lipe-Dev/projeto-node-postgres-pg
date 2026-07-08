-- ==========================================================
-- SCRIPT DE TESTES - PROJETO NODE.JS + POSTGRES
-- Referência: AlunoRepository.ts
-- ==========================================================

-- 1. Criar aluno (Simulando a inserção do Felipe)
INSERT INTO alunos (nome, email, curso) 
VALUES ('Felipe', 'feh-lipe@gmail.com', 'back-end node.js') 
RETURNING id;

-- 2. Buscar aluno por ID
SELECT id, nome, email, curso, criado_em 
FROM alunos 
WHERE id = 2;

-- 3. Atualizar curso de um aluno específico
UPDATE alunos 
SET curso = 'back-end node.js' 
WHERE id = 3;

-- 4. Deletar um aluno
DELETE FROM alunos 
WHERE id = 5;

-- 5. Listar todos os alunos (Útil para conferência geral)
SELECT * FROM alunos ORDER BY id ASC;