const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || 'cinefa';

if (!uri) {
  console.warn("AVISO: MONGODB_URI não encontrada no arquivo .env. Operações de banco de dados irão falhar.");
}

let client = null;
let db = null;
let isConnected = false;

async function connectToDatabase() {
  if (db && isConnected) return db;

  try {
    console.log("Conectando ao MongoDB Atlas...");
    client = new MongoClient(uri, {
      maxPoolSize: 10, // Configurando o Connection Pool
      serverSelectionTimeoutMS: 5000 // Evita travar indefinidamente se a URI estiver errada
    });
    
    await client.connect();
    db = client.db(dbName);
    isConnected = true;
    console.log(`Conectado com sucesso ao banco de dados: ${dbName}`);
    return db;
  } catch (error) {
    console.error("Falha ao conectar no MongoDB Atlas:", error.message);
    isConnected = false;
    db = null;
    client = null;
    // Não rethrow para não derrubar a inicialização do app.js
  }
}

function getDb() {
  if (!db || !isConnected) {
    throw new Error("Conexão com o banco de dados não estabelecida ou indisponível. Verifique o .env.");
  }
  return db;
}

function isDbReady() {
  return isConnected && db !== null;
}

function getClient() {
  return client;
}

module.exports = {
  connectToDatabase,
  getDb,
  getClient,
  isDbReady
};
