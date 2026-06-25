const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
require('dotenv').config();

// Inicialização da conexão com o banco de dados MongoDB Atlas
const { connectDB } = require('./database');
connectDB().catch(err => {
  console.error("Aviso: Conexão inicial com o MongoDB falhou. O servidor continuará rodando. Detalhes:", err.message);
});

// Importação das rotas
const apiRouter = require('./routes/api');
const indexRouter = require('./routes/index');
const filmesRouter = require('./routes/filmes');
const comunidadeRouter = require('./routes/comunidade');

const app = express();

// Configuração do Template Engine (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// 2. Middlewares de Aplicação - Logger Customizado Global
app.use((req, res, next) => {
  const agora = new Date();
  // Formato brasileiro DD/MM/AAAA, HH:MM:SS
  const dataHora = agora.toLocaleString('pt-BR');
  console.log(`[${dataHora}] ${req.method} ${req.originalUrl || req.url}`);
  next();
});

// Middleware padrão morgan (opcional, mantido mais simples)
app.use(morgan('dev'));

app.use(express.json());
// 1. Configurando para lidar com requisições POST vindas de formulários
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Registro das Rotas na arquitetura padrão Express Router
app.use('/api', apiRouter); // API de filmes simulada
app.use('/', indexRouter);
app.use('/filmes', filmesRouter);
app.use('/comunidade', comunidadeRouter);

// 1. Rota coringa final (/*) que captura endpoints inválidos, 
// define status como 404 e renderiza a página de erro customizada (error.ejs)
app.use('/*', (req, res) => {
  res.status(404);
  res.render('error', {
    message: 'Oops! Página Não Encontrada',
    error: {
      status: 404,
      stack: `O endereço "${req.originalUrl}" que você está tentando acessar não existe no CineFã.`
    }
  });
});

// Manipulador de erros global
app.use((err, req, res, next) => {
  // Define variáveis locais para a página de erro
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Renderiza a página de erro
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
