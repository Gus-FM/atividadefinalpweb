const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
require('dotenv').config();

const { connectDB } = require('./database');
connectDB().catch(err => {
  console.error("Aviso: Conexão inicial com o MongoDB falhou. O servidor continuará rodando. Detalhes:", err.message);
});

const apiRouter = require('./routes/api');
const indexRouter = require('./routes/index');
const filmesRouter = require('./routes/filmes');
const comunidadeRouter = require('./routes/comunidade');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use((req, res, next) => {
  const agora = new Date();

  const dataHora = agora.toLocaleString('pt-BR');
  console.log(`[${dataHora}] ${req.method} ${req.originalUrl || req.url}`);
  next();
});

app.use(morgan('dev'));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', apiRouter);
app.use('/', indexRouter);
app.use('/filmes', filmesRouter);
app.use('/comunidade', comunidadeRouter);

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

app.use((err, req, res, next) => {

  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
