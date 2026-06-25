const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

// URL base da API do .env ou fallback local
const API_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';

/* GET home page. */
router.get('/', async (req, res) => {
  try {
    // Faz a requisição assíncrona usando Axios
    const response = await axios.get(`${API_URL}/movies`);
    const movies = response.data;
    
    res.render('index', { 
      title: 'CineFã - O Portal dos Fanáticos por Cinema', 
      movies: movies 
    });
  } catch (error) {
    console.error("Erro ao carregar filmes para a Home Page via Axios:", error.message);
    
    // Fallback caso a API esteja temporariamente indisponível na primeira inicialização
    const fallbackMovies = [
      {
        id: "1",
        titulo: "Interestelar",
        sinopse: "Viagem espacial épica por buracos de minhoca.",
        posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop"
      },
      {
        id: "2",
        titulo: "A Origem",
        sinopse: "Invasão de sonhos e roubo de segredos corporativos.",
        posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop"
      },
      {
        id: "3",
        titulo: "O Cavaleiro das Trevas",
        sinopse: "Batman enfrenta o Coringa em Gotham.",
        posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop"
      }
    ];

    res.render('index', { 
      title: 'CineFã - O Portal dos Fanáticos por Cinema (Modo de Segurança)', 
      movies: fallbackMovies 
    });
  }
});

module.exports = router;
