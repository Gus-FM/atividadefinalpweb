const express = require('express');
const router = express.Router();
const { connectDB } = require('../database');
const { ObjectId } = require('mongodb');

// GET /comunidade - Recupera todas as críticas e renderiza a página da comunidade
router.get('/', async (req, res) => {
  try {
    // Garante a conexão ativa com o banco de dados
    const db = await connectDB();
    
    // Busca todas as críticas armazenadas na coleção "criticas" e ordena pelas mais recentes
    const reviews = await db.collection('criticas')
                            .find()
                            .sort({ dataCriacao: -1 })
                            .toArray();

    // Renderiza o template 'comunidade' passando o array de críticas obtido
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

// POST /comunidade/criar - Captura os dados do formulário Bootstrap e insere uma nova crítica
router.post('/criar', async (req, res) => {
  try {
    const { usuario, filme, nota, texto } = req.body;

    // Validação robusta de presença de dados no req.body
    if (!usuario || !filme || !nota || !texto) {
      return res.status(400).send("Preenchimento incorreto: todos os campos do formulário são obrigatórios.");
    }

    const db = await connectDB();

    // Monta o documento BSON a ser inserido
    const novaCritica = {
      usuario: usuario.trim(),
      filme: filme.trim(),
      nota: parseInt(nota, 10),
      texto: texto.trim(),
      dataCriacao: new Date()
    };

    // Insere o documento na coleção "criticas" do MongoDB Atlas
    await db.collection('criticas').insertOne(novaCritica);

    // Redireciona o cliente para atualizar a listagem na página principal da comunidade
    res.redirect('/comunidade');
  } catch (error) {
    console.error("Erro ao inserir crítica no POST /comunidade/criar:", error.message);
    res.status(500).send(`Erro interno ao tentar salvar a crítica no MongoDB Atlas: ${error.message}`);
  }
});

// POST /comunidade/deletar/:id - Exclui uma crítica específica a partir de seu ID
router.post('/deletar/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Valida se o ID fornecido é uma string compatível com o formato ObjectId do MongoDB
    if (!ObjectId.isValid(id)) {
      return res.status(400).send("O formato do identificador da crítica é inválido.");
    }

    const db = await connectDB();

    // Executa a remoção do registro no banco usando a instância do ObjectId
    const resultado = await db.collection('criticas').deleteOne({ _id: new ObjectId(id) });

    if (resultado.deletedCount === 0) {
      return res.status(404).send("Nenhuma crítica correspondente a este ID foi encontrada para exclusão.");
    }

    // Redireciona para atualizar a listagem
    res.redirect('/comunidade');
  } catch (error) {
    console.error("Erro ao excluir crítica no POST /comunidade/deletar/:id:", error.message);
    res.status(500).send(`Erro interno ao processar a exclusão no MongoDB Atlas: ${error.message}`);
  }
});

module.exports = router;
