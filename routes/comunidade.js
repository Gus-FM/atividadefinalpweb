const express = require('express');
const router = express.Router();
const { connectDB } = require('../database');
const { ObjectId } = require('mongodb');

router.get('/', async (req, res) => {
  try {

    const db = await connectDB();

    const reviews = await db.collection('criticas')
                            .find()
                            .sort({ dataCriacao: -1 })
                            .toArray();

    res.render('comunidade', {
      title: 'Comunidade - CineFã',
      reviews: reviews,
      dbWarning: null
    });
  } catch (error) {
    console.error("Erro ao obter críticas no GET /comunidade:", error.message);
    res.render('comunidade', {
      title: 'Comunidade - CineFã',
      reviews: [],
      dbWarning: `Não foi possível conectar ao banco de dados: ${error.message}. Verifique a configuração do seu arquivo .env.`
    });
  }
});

router.post('/criar', async (req, res) => {
  try {
    const { usuario, filme, nota, texto } = req.body;

    if (!usuario || !filme || !nota || !texto) {
      return res.status(400).send("Preenchimento incorreto: todos os campos do formulário são obrigatórios.");
    }

    const db = await connectDB();

    const novaCritica = {
      usuario: usuario.trim(),
      filme: filme.trim(),
      nota: parseInt(nota, 10),
      texto: texto.trim(),
      dataCriacao: new Date()
    };

    await db.collection('criticas').insertOne(novaCritica);

    res.redirect('/comunidade');
  } catch (error) {
    console.error("Erro ao inserir crítica no POST /comunidade/criar:", error.message);
    res.status(500).send(`Erro interno ao tentar salvar a crítica no MongoDB Atlas: ${error.message}`);
  }
});

router.post('/deletar/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).send("O formato do identificador da crítica é inválido.");
    }

    const db = await connectDB();

    const resultado = await db.collection('criticas').deleteOne({ _id: new ObjectId(id) });

    if (resultado.deletedCount === 0) {
      return res.status(404).send("Nenhuma crítica correspondente a este ID foi encontrada para exclusão.");
    }

    res.redirect('/comunidade');
  } catch (error) {
    console.error("Erro ao excluir crítica no POST /comunidade/deletar/:id:", error.message);
    res.status(500).send(`Erro interno ao processar a exclusão no MongoDB Atlas: ${error.message}`);
  }
});

module.exports = router;
