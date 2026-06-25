const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_API_URL = process.env.TMDB_API_URL || 'https://api.themoviedb.org/3';

const fallbackMovies = [
  {
    id: "1",
    titulo: "Interestelar",
    sinopse: "As reservas naturais da Terra estão se esgotando e um grupo de astronautas recebe a missão de verificar possíveis planetas para receber a população mundial, possibilitando a continuação da espécie humana. Cooper lidera a missão.",
    genero: "Ficção Científica, Drama",
    ano: 2014,
    posterUrl: "https://image.tmdb.org/t/p/w500/6ricSDD83BClJsFdGB6x7cM0MFQ.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/2ssWTSVklAEc98frZUQhgtGHx7s.jpg"
  },
  {
    id: "2",
    titulo: "A Origem",
    sinopse: "Dom Cobb é um ladrão profissional com a rara habilidade de roubar segredos do inconsciente, obtidos durante o estado de sono. Impedido de retornar para sua família, ele recebe uma oportunidade de redenção: realizar a inserção de uma ideia na mente do herdeiro de um império.",
    genero: "Ficção Científica, Ação",
    ano: 2010,
    posterUrl: "https://image.tmdb.org/t/p/w500/9e3Dz7aCANy5aRUQF745IlNloJ1.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg"
  },
  {
    id: "3",
    titulo: "O Cavaleiro das Trevas",
    sinopse: "Com a ajuda de Jim Gordon e Harvey Dent, Batman mantém a ordem em Gotham City. Mas um jovem e brilhante criminoso conhecido como Coringa surge para espalhar o caos e testar os limites morais do Homem-Morcego.",
    genero: "Ação, Policial, Drama",
    ano: 2008,
    posterUrl: "https://image.tmdb.org/t/p/w500/4lj1ikfsSmMZNyfdi8R8Tv5tsgb.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg"
  }
];

router.get('/', async (req, res) => {
  if (!TMDB_API_KEY) {
    console.warn("Aviso: TMDB_API_KEY não configurada no arquivo .env. Usando filmes de fallback.");
    return res.render('index', {
      title: 'CineFã - O Portal dos Fanáticos por Cinema (Modo de Demonstração)',
      movies: fallbackMovies
    });
  }

  try {
    const [genresResponse, moviesResponse] = await Promise.all([
      axios.get(`${TMDB_API_URL}/genre/movie/list`, {
        params: { api_key: TMDB_API_KEY, language: 'pt-BR' }
      }),
      axios.get(`${TMDB_API_URL}/movie/popular`, {
        params: { api_key: TMDB_API_KEY, language: 'pt-BR', page: 1 }
      })
    ]);

    const genres = genresResponse.data.genres || [];
    const genresMap = {};
    genres.forEach(g => {
      genresMap[g.id] = g.name;
    });

    const tmdbMovies = moviesResponse.data.results || [];
    const mappedMovies = tmdbMovies.map(movie => {
      const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
      const genresStr = movie.genre_ids ? movie.genre_ids.map(id => genresMap[id]).filter(Boolean).join(', ') : 'N/A';
      return {
        id: movie.id,
        titulo: movie.title,
        ano: year,
        sinopse: movie.overview || 'Sem sinopse disponível.',
        genero: genresStr || 'Gênero não informado',
        posterUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=500&auto=format&fit=crop',
        bannerUrl: movie.backdrop_path ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}` : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1280&auto=format&fit=crop'
      };
    });

    res.render('index', {
      title: 'CineFã - O Portal dos Fanáticos por Cinema',
      movies: mappedMovies
    });
  } catch (error) {
    console.error("Erro ao carregar filmes do TMDB:", error.message);
    res.render('index', {
      title: 'CineFã - O Portal dos Fanáticos por Cinema (Modo de Segurança)',
      movies: fallbackMovies
    });
  }
});

module.exports = router;
