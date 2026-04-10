# Projeto P1 — API REST com Node.js, MySQL e MongoDB

API backend desenvolvida com Node.js utilizando arquitetura em camadas, Docker Compose e dois bancos de dados simultâneos.

## Tecnologias

- Node.js
- Express
- MySQL + Sequelize
- MongoDB + Mongoose
- Docker Compose

## Arquitetura

Routes → Controllers → Services → Repositories → Models

## Como rodar o projeto

### Pré-requisitos
- Docker Desktop instalado e rodando

### Passo a passo

1. Clone o repositório
2. Crie o arquivo `.env` baseado no `.env.example`
3. Preencha as senhas no `.env`
4. Rode o comando:

```bash
docker-compose up --build
```

## Endpoints

### Usuários (MySQL)
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/users | Lista todos os usuários |
| GET | /api/users/:id | Busca usuário por ID |
| POST | /api/users | Cria um usuário |
| PUT | /api/users/:id | Atualiza um usuário |
| DELETE | /api/users/:id | Deleta um usuário |

### Produtos (MongoDB)
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/products | Lista todos os produtos |
| GET | /api/products/:id | Busca produto por ID |
| POST | /api/products | Cria um produto |
| PUT | /api/products/:id | Atualiza um produto |
| DELETE | /api/products/:id | Deleta um produto |

### Exemplo de body — Usuário
```json
{
  "name": "João Victor",
  "email": "joao@email.com",
  "age": 25
}
```

### Exemplo de body — Produto
```json
{
  "name": "Notebook",
  "description": "Notebook gamer",
  "price": 4500,
  "stock": 10
}
```