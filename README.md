# Projeto: Gerenciamento de Alunos com Node.js e PostgreSQL (Nativo)

Este repositório contém a implementação prática desenvolvida durante o módulo de **Banco de Dados: Postgres + TypeScript**. O objetivo principal foi conectar uma aplicação Node.js ao PostgreSQL utilizando o driver oficial `pg`, executando *queries* puras, tipagem rigorosa e transações, sem a abstração de ORMs.

## node-postgres         - biblioteca 'pg'

O node-postgres é uma coleção de módulos Node.js para interagir com seu banco de dados PostgreSQL. Ele oferece suporte a callbacks, promises, async/await, pool de conexões, prepared statements, cursores, streaming de resultados, bindings C/C++, análise sintática avançada e muito mais! Assim como o próprio PostgreSQL, ele possui uma grande variedade de recursos: esta documentação visa ajudá-lo a começar rapidamente e na direção certa. Ela também busca fornecer guias para tópicos mais avançados e casos específicos, permitindo que você explore todo o poder do PostgreSQL a partir do Node.js.  
Fonte: [node-postgres.com](https://node-postgres.com/)

## 🎯 Objetivo da Aula

Entender o que acontece "por baixo dos panos" em uma aplicação que interage com banco de dados, focando em:

* Conexão segura utilizando `Pool`.

* Queries parametrizadas para prevenção de *SQL Injection*.

* Tipagem estrita com TypeScript (`QueryResult<T>`).

* Manipulação de transações (`BEGIN`, `COMMIT`, `ROLLBACK`)

## 🛠 Tecnologias Utilizadas

* **Node.js** (versão 18+)
* **TypeScript**
* **PostgreSQL**
* **Driver oficial `pg**` (`npm install pg @types/pg`)

## 🚀 Como Rodar a Aplicação

1. **Clone este repositório.**
2. **Instale as dependências:**

```bash
npm install
```

3. **Configure as variáveis de ambiente:**

Crie um arquivo `.env` na raiz do projeto baseado no exemplo (nunca versionar este arquivo!):

```env
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=suasenha
PGDATABASE=nome_do_banco
```

4. **Execute o projeto:**
```bash
npx ts-node src/index.ts
```

## 📊 Estrutura do Banco de Dados (`sctec_db`)

O projeto utiliza a tabela `alunos` para demonstrar o CRUD completo:

| Coluna | Tipo | Descrição |
| --- | --- | --- |
| `id` | SERIAL | Chave primária autoincrementável |
| `nome` | VARCHAR(100) | Nome do aluno |
| `email` | VARCHAR(150) | E-mail (único) |
| `curso` | VARCHAR(100) | Nome do curso matriculado |
| `criado_em` | TIMESTAMP | Data de criação (padrão `NOW()`) |

*[Exemplo de registros contidos no sistema]*

## 🐛 Erros Comuns e Soluções

Alguns erros que podem ocorrer na conexão ou nas requisições:

* `ECONNREFUSED`: Verifique se o serviço do PostgreSQL está ativo.

* `Cannot read rows of undefined`: Geralmente causado pela falta de `await` na execução da *query*.

* `23505`: Erro de violação de restrição `UNIQUE` (ex: e-mail duplicado).

---

## 🧪 Testes de Validação (CRUD)

A seguir os cenários de teste validados para garantir a integridade das operações com o `sctec_db`.

💡 Como testar: > Todos os scripts de teste estão disponíveis no arquivo queries.sql na raiz deste repositório. Você pode copiar essas queries e executá-las no seu cliente SQL de preferência (DBeaver, pgAdmin ou terminal psql) para validar as operações CRUD do projeto.

Cenários testados:

* Criação: Inserção de novo registro e retorno do ID gerado.

* Leitura: Busca por ID específico.

* Atualização: Modificação da coluna curso para um ID existente.

* Remoção: Exclusão de registro específico.

### 1. Criação de Aluno

* **Operação:** `INSERT` na tabela `alunos`.
* **Ação:** Cadastro do aluno Felipe.
* **SQL Executado:**

```sql
INSERT INTO alunos (nome, email, curso) 
VALUES ('Felipe', 'feh-lipe@gmail.com', 'back-end node.js') RETURNING *;
```

* **Resultado Esperado:** Retorno do `id = 1`.

### 2. Busca por ID

* **Operação:** `SELECT` na tabela `alunos` filtrando pela chave primária.
* **Ação:** Buscar dados do aluno com `id = 2`.
* **SQL Executado:**

```sql
SELECT * FROM alunos WHERE id = 2;
```

* **Resultado Esperado:** Objeto contendo os dados de "Cleia Maia" (id, nome e-mail, curso e data de criação).

### 3. Atualização de Registro

* **Operação:** `UPDATE` na tabela `alunos`.
* **Ação:** Atualizar o curso do aluno `id = 3` para `back-end node.js`.
* **SQL Executado:**

```sql
UPDATE alunos 
SET curso = 'back-end node.js' 
WHERE id = 3 RETURNING id, nome, curso;
```

* **Resultado Esperado:** Confirmação de 1 linha afetada (`rowCount: 1`) eObjeto contendo os dados de "João Silva" (id, nome, curso)

### 4. Remoção de Aluno

* **Operação:** `DELETE` na tabela `alunos`.
* **Ação:** Excluir registro do aluno `id = 5`.
* **SQL Executado:**

```sql
DELETE FROM alunos WHERE id = 5;
```

* **Resultado Esperado:** Caso o ID exista, remoção bem-sucedida retornando uma mensagem validando. Caso não exista, a aplicação deve tratar o retorno de `rowCount: 0` para informar que nenhum registro foi removido, com retorno de uma mensagem de aviso.

---

## 💡 Insights e Aprendizados

Durante este projeto, a prática me trouxe clareza sobre conceitos fundamentais de banco de dados e Node.js.

### 🛠 Decisões Técnicas

* Uso de `Pool` em vez de `Client`:  
Para garantir a eficiência e escalabilidade, utilizei a classe `Pool` da biblioteca `pg`. Esta abordagem permite o reuso de conexões (connection pooling), evitando a sobrecarga de abrir e fechar uma nova conexão TCP a cada consulta ao banco, o que é crucial em aplicações de produção.

* Queries Parametrizadas (`$1, $2`...):  
Adotei estritamente o uso de queries parametrizadas. Isso elimina o risco de ataques de SQL Injection, garantindo que os dados de entrada do usuário sejam tratados apenas como dados e nunca como comandos SQL executáveis.

* Isolamento no Padrão Repository:  
Todo o código de persistência foi isolado na camada de repositories. Isso mantém a lógica de acesso a dados separada da lógica de negócio, facilitando a manutenção e permitindo que qualquer alteração nas tabelas do banco de dados exija mudanças em apenas um local do código.

* Tipagem com TypeScript:  
Utilizei interfaces TypeScript para mapear o retorno das queries (`QueryResult<T>`). Isso garante segurança de tipo em todo o fluxo da aplicação, prevenindo erros em tempo de execução que seriam difíceis de rastrear em um ambiente JavaScript puro.

* Gerenciamento de Transações:  
Para operações que exigem integridade atômica (tudo ou nada), utilizei de um `client` dedicado extraído do `pool`, permitindo a execução explícita de comandos `BEGIN`, `COMMIT` e `ROLLBACK`.
