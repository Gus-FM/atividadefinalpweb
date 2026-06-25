const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_API_URL = process.env.TMDB_API_URL || 'https://api.themoviedb.org/3';

const fallbackMovies = {
  "1": {
    id: "1",
    titulo: "Interestelar",
    sinopse: "As reservas naturais da Terra estão se esgotando e um grupo de astronautas recebe a missão de verificar possíveis planetas para receber a população mundial, possibilitando a continuação da espécie humana. Cooper lidera a missão.",
    genero: "Ficção Científica, Drama",
    ano: 2014,
    diretor: "Christopher Nolan",
    elenco: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    avaliacao: 8.7,
    posterUrl: "https://image.tmdb.org/t/p/w500/6ricSDD83BClJsFdGB6x7cM0MFQ.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/2ssWTSVklAEc98frZUQhgtGHx7s.jpg"
  },
  "2": {
    id: "2",
    titulo: "A Origem",
    sinopse: "Dom Cobb é um ladrão profissional com a rara habilidade de roubar segredos do inconsciente, obtidos durante o estado de sono. Impedido de retornar para sua família, ele recebe uma oportunidade de redenção: realizar a inserção de uma ideia na mente do herdeiro de um império.",
    genero: "Ficção Científica, Ação",
    ano: 2010,
    diretor: "Christopher Nolan",
    elenco: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    avaliacao: 8.8,
    posterUrl: "https://image.tmdb.org/t/p/w500/9e3Dz7aCANy5aRUQF745IlNloJ1.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg"
  },
  "3": {
    id: "3",
    titulo: "O Cavaleiro das Trevas",
    sinopse: "Com a ajuda de Jim Gordon e Harvey Dent, Batman mantém a ordem em Gotham City. Mas um jovem e brilhante criminoso conhecido como Coringa surge para espalhar o caos e testar os limites morais do Homem-Morcego.",
    genero: "Ação, Policial, Drama",
    ano: 2008,
    diretor: "Christopher Nolan",
    elenco: "Christian Bale, Heath Ledger, Aaron Eckhart",
    avaliacao: 9.0,
    posterUrl: "https://image.tmdb.org/t/p/w500/4lj1ikfsSmMZNyfdi8R8Tv5tsgb.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg"
  }
};

router.get('/', (req, res) => {
  res.redirect('/');
});

router.get('/:id', async (req, res) => {
  const id = req.params.id;

  if (!TMDB_API_KEY && fallbackMovies[id]) {
    return res.render('filme-detalhes', {
      title: `${fallbackMovies[id].titulo} - CineFã (Demonstração)`,
      movie: fallbackMovies[id]
    });
  }

  try {
    const response = await axios.get(`${TMDB_API_URL}/movie/${id}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: 'pt-BR',
        append_to_response: 'credits'
      }
    });

    const tmdbMovie = response.data;

    const year = tmdbMovie.release_date ? new Date(tmdbMovie.release_date).getFullYear() : 'N/A';
    const genresStr = tmdbMovie.genres ? tmdbMovie.genres.map(g => g.name).join(', ') : 'N/A';
    const directorObj = tmdbMovie.credits && tmdbMovie.credits.crew ? tmdbMovie.credits.crew.find(c => c.job === 'Director') : null;
    const director = directorObj ? directorObj.name : 'Desconhecido';
    const castList = tmdbMovie.credits && tmdbMovie.credits.cast ? tmdbMovie.credits.cast.slice(0, 5).map(c => c.name).join(', ') : 'Desconhecido';

    const mappedMovie = {
      id: tmdbMovie.id,
      titulo: tmdbMovie.title,
      ano: year,
      sinopse: tmdbMovie.overview || 'Sem sinopse disponível.',
      genero: genresStr || 'Gênero não informado',
      posterUrl: tmdbMovie.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}` : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=500&auto=format&fit=crop',
      bannerUrl: tmdbMovie.backdrop_path ? `https://image.tmdb.org/t/p/w1280${tmdbMovie.backdrop_path}` : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1280&auto=format&fit=crop',
      avaliacao: tmdbMovie.vote_average ? tmdbMovie.vote_average.toFixed(1) : '0.0',
      diretor: director,
      elenco: castList
    };

    res.render('filme-detalhes', {
      title: `${mappedMovie.titulo} - CineFã`,
      movie: mappedMovie
    });
  } catch (error) {
    console.error(`Erro ao carregar detalhes do filme ${id} do TMDB:`, error.message);

    if (fallbackMovies[id]) {
      console.log(`Usando dados de fallback para o filme ${id}.`);
      return res.render('filme-detalhes', {
        title: `${fallbackMovies[id].titulo} - CineFã (Modo de Segurança)`,
        movie: fallbackMovies[id]
      });
    }

    if (error.response && error.response.status === 404) {
      res.status(404).render('error', {
        message: 'Filme não encontrado no acervo do TMDB.',
        error: { status: 404, stack: '' }
      });
    } else {
      res.status(500).render('error', {
        message: 'Erro interno ao tentar obter os detalhes do filme do TMDB.',
        error: { status: 500, stack: error.message }
      });
    }
  }
});

module.exports = router;
