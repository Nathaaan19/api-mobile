# API Mobile - Biblioteca de Jogos

API REST em Node.js, Express e TypeScript para gerenciar uma biblioteca pessoal de jogos e reviews.

## Tecnologias

- Node.js
- Express
- TypeScript
- UUID

## Como rodar

Instale as dependências:

```bash
npm install
```

Rode em modo desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

## Build

Para gerar os arquivos JavaScript em `dist/`:

```bash
npm run build
```

Para rodar a versão compilada:

```bash
npm start
```

## Login

### POST `/login`

Realiza a autenticação básica.

Body:

```json
{
  "email": "usuario@esoft.com",
  "password": "Abc123"
}
```

Resposta `200 OK`:

```json
{
  "token": "550e8400-e29b-41d4-a716-446655440000"
}
```

## Jogos

### GET `/jogos`

Retorna todos os jogos cadastrados.

### GET `/jogos/:id`

Retorna um jogo pelo ID.

### POST `/jogos`

Cadastra um novo jogo.

Body:

```json
{
  "nome": "Elden Ring",
  "tipo": "RPG",
  "nota": 9,
  "review": "Desafiador e visualmente impecável."
}
```

Resposta `201 Created`:

```json
{
  "id": 3,
  "nome": "Elden Ring",
  "tipo": "RPG",
  "nota": 9,
  "review": "Desafiador e visualmente impecável."
}
```

### PUT `/jogos/:id`

Atualiza todos os dados de um jogo existente.

Todos os campos são obrigatórios:

```json
{
  "nome": "Elden Ring - DLC",
  "tipo": "RPG",
  "nota": 10,
  "review": "Melhorou o que já era perfeito."
}
```

### DELETE `/jogos/:id`

Remove um jogo cadastrado.

Resposta:

```text
204 No Content
```

## Observações

Os dados são armazenados em memória. Ao reiniciar a API, os dados voltam para a lista inicial.
