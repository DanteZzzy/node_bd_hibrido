const mongoose = require('mongoose');

const connectMongo = async () => {
  try {
    // Utiliza a URI definida no .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Conectado!');
  } catch (err) {
    console.error('❌ Erro Mongo:', err);
  }
};

module.exports = connectMongo;