const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const API_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';

// GET /filmes - Redireciona para a página inicial onde está o acervo
router.get('/', (req, res) => {
  res.redirect('/');
});

// GET /filmes/:id - Perfil dinâmico de um filme específico
router.get('/:id', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/movies/${req.params.id}`);
    const movie = response.data;
    res.render('filme-detalhes', { 
      title: `${movie.titulo} - CineFã`, 
      movie: movie 
    });
  } catch (error) {
    console.error(`Erro ao carregar detalhes do filme ${req.params.id} via Axios:`, error.message);
    
    // Se a API retornou 404
    if (error.response && error.response.status === 404) {
      res.status(404).render('error', { 
        message: 'Filme não encontrado no acervo do CineFã.', 
        error: { status: 404, stack: '' } 
      });
    } else {
      res.status(500).render('error', { 
        message: 'Erro interno ao tentar obter os detalhes do filme.', 
        error: { status: 500, stack: error.message } 
      });
    }
  }
});

module.exports = router;
