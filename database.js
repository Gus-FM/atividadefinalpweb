const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || 'cinefa';

if (!uri) {
  console.warn("AVISO: MONGO_URI ou MONGODB_URI não encontrada no arquivo .env.");
}

let client = null;
let db = null;

async function connectDB() {
  if (db) return db;

  try {
    if (!client) {
      client = new MongoClient(uri, {
        maxPoolSize: 20, // Pool de conexões configurado com maxPoolSize=20
        serverSelectionTimeoutMS: 5000
      });
      await client.connect();
      console.log("Conectado com sucesso ao MongoDB Atlas (pool ativo).");
    }
    db = client.db(dbName);
    return db;
  } catch (error) {
    console.error("Erro na conexão com o MongoDB Atlas via connectDB:", error.message);
    throw error;
  }
}

module.exports = { connectDB };
