require('dotenv').config();
const express = require('express');
const connectMongo = require('./config/mongo');
const sequelize = require('./config/mysql');

// Importação dos Controllers
const UserController = require('./controllers/userController');
const ProductController = require('./controllers/productController');

const app = express();
app.use(express.json());

// Inicializa Conexões
connectMongo();
sequelize.sync().then(() => console.log('✅ MySQL Sincronizado!'));

// --- ROTAS USUÁRIOS (MySQL) ---
app.post('/users', UserController.create);
app.get('/users', UserController.getAll);
app.put('/users/:id', UserController.update);
app.delete('/users/:id', UserController.delete);

// --- ROTAS PRODUTOS (MongoDB) ---
app.post('/products', ProductController.create);
app.get('/products', ProductController.getAll);
app.put('/products/:id', ProductController.update);
app.delete('/products/:id', ProductController.delete);

// Porta dinâmica via ENV
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));