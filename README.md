# 🚀 Node.js Hybrid Backend (MySQL & MongoDB)

Este projeto implementa uma aplicação backend utilizando **Node.js** com uma **Arquitetura em Camadas**. A aplicação gerencia dois bancos de dados simultaneamente através do **Docker Compose**: **MySQL** (Relacional) e **MongoDB** (Não-Relacional).

---

## 🛠️ Tecnologias e Dependências

* **Runtime:** Node.js
* **Framework:** Express
* **ORM (MySQL):** Sequelize
* **ODM (MongoDB):** Mongoose
* **Infraestrutura:** Docker & Docker Compose
* **Driver de Banco:** `mysql2`

---

## 🏗️ Arquitetura do Sistema

A aplicação segue o padrão de camadas para garantir a separação de responsabilidades:

1.  **Config (`src/config/`):** Centraliza as strings de conexão e inicialização dos bancos.
2.  **Models (`src/models/`):** Define a estrutura dos dados (Tabelas no MySQL e Schemas no Mongo).
3.  **Services (`src/services/`):** Contém a lógica de negócio e as regras de manipulação de dados.
4.  **Controllers (`src/controllers/`):** Gerencia as requisições HTTP e as respostas (res.status, res.json).
5.  **App (`src/app.js`):** Ponto de entrada que inicializa o servidor e as rotas.

---

## 🔐 Configuração das Variáveis de Ambiente (.env)

O projeto utiliza o `dotenv` para gerenciar credenciais. Crie um arquivo chamado `.env` na raiz do projeto e preencha conforme abaixo:

```env
PORT=3000

# Conexão MySQL
MYSQL_DB=p1
MYSQL_USER=root
MYSQL_PASS=root
MYSQL_HOST=localhost

# Conexão MongoDB
MONGO_URI=mongodb://localhost:27017/p1
```

## 📁 Estrutura de Arquivos

```text
projeto-backend/
├── src/
│   ├── config/
│   │   ├── mongo.js
│   │   └── mysql.js
│   ├── controllers/
│   │   ├── ProductController.js
│   │   └── UserController.js
│   ├── models/
│   │   ├── Product.js
│   │   └── User.js
│   ├── services/
│   │   ├── ProductService.js
│   │   └── UserService.js
│   └── app.js
├── docker-compose.yml
└── package.json
```


## 💻 Comandos Necessários

### 1. Preparação (No Terminal ou Git Bash)

```bash
# Iniciar projeto
npm init -y

# Instalar dependências
npm install express mongoose mysql2 sequelize

# Instalar nodemon (opcional para desenvolvimento)
npm install --save-dev nodemon
```

### 2. Configuração do Script de Inicialização
No arquivo package.json, adicione o script para rodar o ambiente de desenvolvimento:
```json
"scripts": {
  "dev": "nodemon src/app.js"
}
```

### 3. Infraestrutura (Docker)

```bash
# Subir os bancos de dados
docker-compose up -d

# Verificar se os containers estão rodando
docker ps

# Execução do backend
npm run dev
```

## 🛣️ Endpoints da API

### CRUD Usuários (MySQL)
`POST` /users: Criar usuário.

`GET` /users: Listar todos.

`PUT` /users/:id: Atualizar (ID numérico).

`DELETE` /users/:id: Remover (ID numérico).

### CRUD Produtos (MongoDB)
`POST` /products: Criar produto.

`GET` /products: Listar todos.

`PUT` /products/:id: Atualizar (ObjectID hexadecimal).

`DELETE` /products/:id: Remover (ObjectID hexadecimal).

## 🧪 Como Testar

Para testar os endpoints, recomendo o uso da extensão **Thunder Client** no VS Code ou o **Postman**.

### Exemplos de Body (JSON)

#### **Usuários (MySQL)**
- **Rota:** `POST /users`
```json
{
  "name": "Seu Nome",
  "email": "teste@email.com"
}
```

#### **Produtos (MongoDB)**

- **Rota:** `POST /products`

```json
{
  "name": "Notebook Gamer",
  "price": 4500.00
}
```
- Dica: Para os métodos PUT e DELETE do MongoDB, utilize o ID hexadecimal gerado automaticamente (ex: 65ef12...) na URL.