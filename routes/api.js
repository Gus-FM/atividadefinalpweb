const express = require('express');
const router = express.Router();

// Mock de dados de filmes com URLs de imagens do Unsplash de alta qualidade
const movies = [
  {
    id: "1",
    titulo: "Interestelar",
    sinopse: "As reservas naturais da Terra estão se esgotando e um grupo de astronautas recebe a missão de verificar possíveis planetas para receber a população mundial, possibilitando a continuação da espécie humana. Cooper lidera a missão.",
    genero: "Ficção Científica, Drama",
    ano: 2014,
    diretor: "Christopher Nolan",
    elenco: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    avaliacao: 8.7,
    posterUrl: "https://image.tmdb.org/t/p/w500/6ricSDD83BClJsFdGB6x7cM0MFQ.jpg", // Imagem espacial/futurista
    bannerUrl: "https://image.tmdb.org/t/p/w1280/2ssWTSVklAEc98frZUQhgtGHx7s.jpg"
  },
  {
    id: "2",
    titulo: "A Origem",
    sinopse: "Dom Cobb é um ladrão profissional com a rara habilidade de roubar segredos do inconsciente, obtidos durante o estado de sono. Impedido de retornar para sua família, ele recebe uma oportunidade de redenção: realizar a inserção de uma ideia na mente do herdeiro de um império.",
    genero: "Ficção Científica, Ação",
    ano: 2010,
    diretor: "Christopher Nolan",
    elenco: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    avaliacao: 8.8,
    posterUrl: "https://image.tmdb.org/t/p/w500/9e3Dz7aCANy5aRUQF745IlNloJ1.jpg", // Imagem abstrata de blocos/cidade
    bannerUrl: "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg"
  },
  {
    id: "3",
    titulo: "O Cavaleiro das Trevas",
    sinopse: "Com a ajuda de Jim Gordon e Harvey Dent, Batman mantém a ordem em Gotham City. Mas um jovem e brilhante criminoso conhecido como Coringa surge para espalhar o caos e testar os limites morais do Homem-Morcego.",
    genero: "Ação, Policial, Drama",
    ano: 2008,
    diretor: "Christopher Nolan",
    elenco: "Christian Bale, Heath Ledger, Aaron Eckhart",
    avaliacao: 9.0,
    posterUrl: "https://image.tmdb.org/t/p/w500/4lj1ikfsSmMZNyfdi8R8Tv5tsgb.jpg", // Silhueta escura e misteriosa
    bannerUrl: "https://image.tmdb.org/t/p/w1280/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg"
  },
  {
    id: "4",
    titulo: "Pulp Fiction",
    sinopse: "As vidas de dois assassinos profissionais, do gângster que os chefia e de sua esposa, de um boxeador pago para perder uma luta e de um casal de assaltantes se cruzam em uma série de incidentes engraçados e violentos.",
    genero: "Policial, Drama",
    ano: 1994,
    diretor: "Quentin Tarantino",
    elenco: "John Travolta, Samuel L. Jackson, Uma Thurman",
    avaliacao: 8.9,
    posterUrl: "https://image.tmdb.org/t/p/w500/tptjnB2LDbuUWya9Cx5sQtv5hqb.jpg", // Estilo neon retro/cinema
    bannerUrl: "https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg"
  },
  {
    id: "5",
    titulo: "Duna: Parte Dois",
    sinopse: "Paul Atreides se une a Chani e aos Fremen enquanto busca vingança contra os conspiradores que destruíram sua família. Enfrentando uma escolha entre o amor de sua vida e o destino do universo, ele tenta evitar um futuro terrível que só ele pode prever.",
    genero: "Ficção Científica, Aventura",
    ano: 2024,
    diretor: "Denis Villeneuve",
    elenco: "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    avaliacao: 8.6,
    posterUrl: "https://image.tmdb.org/t/p/w500/8LJJjLjAzAwXS40S5mx79PJ2jSs.jpg", // Paisagem desértica dourada
    bannerUrl: "https://image.tmdb.org/t/p/w1280/eZ239CUp1d6OryZEBPnO2n87gMG.jpg"
  },
  {
    id: "6",
    titulo: "Blade Runner 2049",
    sinopse: "Trinta anos após os acontecimentos do primeiro filme, um novo replicante, o oficial K da polícia de Los Angeles, descobre um segredo há muito enterrado que tem o potencial de mergulhar o que resta da sociedade no caos.",
    genero: "Ficção Científica, Mistério",
    ano: 2017,
    diretor: "Denis Villeneuve",
    elenco: "Ryan Gosling, Harrison Ford, Ana de Armas",
    avaliacao: 8.0,
    posterUrl: "https://image.tmdb.org/t/p/w500/49pANIZXRAdHUiWjjBv4vxPeqRC.jpg", // Chuva e luzes neon
    bannerUrl: "https://image.tmdb.org/t/p/w1280/mVr0UiqyltcfqxbAUcLl9zWL8ah.jpg"
  },
  {
    id: "7",
    titulo: "Matrix",
    sinopse: "Um programador de computador descobre que a realidade em que vive é uma simulação criada por máquinas inteligentes e se junta a uma rebelião para libertar a humanidade.",
    genero: "Ficção Científica, Ação",
    ano: 1999,
    diretor: "Lana Wachowski, Lilly Wachowski",
    elenco: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    avaliacao: 8.7,
    posterUrl: "https://image.tmdb.org/t/p/w500/lDqMDI3xpbB9UQRyeXfei0MXhqb.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/tlm8UkiQsitc8rSuIAscQDCnP8d.jpg"
  },
  {
    id: "8",
    titulo: "O Poderoso Chefão",
    sinopse: "O patriarca envelhecido de uma dinastia do crime organizado transfere o controle de seu império clandestino para seu filho relutante.",
    genero: "Drama, Policial",
    ano: 1972,
    diretor: "Francis Ford Coppola",
    elenco: "Marlon Brando, Al Pacino, James Caan",
    avaliacao: 9.2,
    posterUrl: "https://image.tmdb.org/t/p/w500/oJagOzBu9Rdd9BrciseCm3U3MCU.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/ejdD20cdHNFAYAN2DlqPToXKyzx.jpg"
  },
  {
    id: "9",
    titulo: "O Senhor dos Anéis: A Sociedade do Anel",
    sinopse: "Um jovem hobbit chamado Frodo Bolseiro é encarregado de destruir um anel lendário e perigoso para salvar a Terra Média do Lorde das Trevas, Sauron.",
    genero: "Aventura, Fantasia",
    ano: 2001,
    diretor: "Peter Jackson",
    elenco: "Elijah Wood, Ian McKellen, Orlando Bloom",
    avaliacao: 8.9,
    posterUrl: "https://image.tmdb.org/t/p/w500/tlvsNCwWEIgwAM23aNzTmMIcPEZ.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/oiwc338EoBgS4sEI2ixAny4KQKg.jpg"
  },
  {
    id: "10",
    titulo: "A Viagem de Chihiro",
    sinopse: "Durante a mudança de sua família para o subúrbio, uma garota de 10 anos vagueia por um mundo governado por deuses, bruxas e espíritos, onde os humanos são transformados em bestas.",
    genero: "Animação, Fantasia, Aventura",
    ano: 2001,
    diretor: "Hayao Miyazaki",
    elenco: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    avaliacao: 8.6,
    posterUrl: "https://image.tmdb.org/t/p/w500/ivHwYw3b03dFqRkcqaDSxjj2LQT.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/ynpXfIy775fMdvhed3gY4T5ZbxC.jpg"
  },
  {
    id: "11",
    titulo: "Clube da Luta",
    sinopse: "Um trabalhador de escritório com insônia e um fabricante de sabão descompromissado formam um clube de luta clandestino que evolui para algo muito maior e perigoso.",
    genero: "Drama, Suspense",
    ano: 1999,
    diretor: "David Fincher",
    elenco: "Brad Pitt, Edward Norton, Helena Bonham Carter",
    avaliacao: 8.8,
    posterUrl: "https://image.tmdb.org/t/p/w500/mCICnh7QBH0gzYaTQChBDDVIKdm.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/c6OLXfKAk5BKeR6broC8pYiCquX.jpg"
  },
  {
    id: "12",
    titulo: "Parasita",
    sinopse: "A ganância e a discriminação de classe ameaçam a recém-formada relação simbiótica entre a rica família Park e o clã Kim, que vive na miséria.",
    genero: "Drama, Suspense, Comédia",
    ano: 2019,
    diretor: "Bong Joon Ho",
    elenco: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    avaliacao: 8.5,
    posterUrl: "https://image.tmdb.org/t/p/w500/igw938inb6Fy0YVcwIyxQ7Lu5FO.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/5qVLF9WTdBDA08fsZ9H5clJ6umI.jpg"
  },
  {
    id: "13",
    titulo: "O Rei Leão",
    sinopse: "O jovem príncipe leão Simba foge de seu reino após a morte de seu pai, Mufasa, apenas para aprender o verdadeiro significado de responsabilidade e bravura com a ajuda de novos amigos.",
    genero: "Animação, Aventura, Drama",
    ano: 1994,
    diretor: "Roger Allers, Rob Minkoff",
    elenco: "Matthew Broderick, Jeremy Irons, James Earl Jones",
    avaliacao: 8.5,
    posterUrl: "https://image.tmdb.org/t/p/w500/8aIvm8OaJISOpVTt7rMIh7X35G5.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/q00H8EqULYSK74lgevMkhmGGLHn.jpg"
  },
  {
    id: "14",
    titulo: "Forrest Gump: O Contador de Histórias",
    sinopse: "As presidências de Kennedy e Johnson, os eventos do Vietnã, Watergate e outros fatos históricos se desenrolam sob a perspectiva de um homem do Alabama com um QI de 75, cujo único desejo é reencontrar seu amor de infância.",
    genero: "Drama, Romance",
    ano: 1994,
    diretor: "Robert Zemeckis",
    elenco: "Tom Hanks, Robin Wright, Gary Sinise",
    avaliacao: 8.8,
    posterUrl: "https://image.tmdb.org/t/p/w500/d74WpIsH8379TIL4wUxDneRCYv2.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/66Kn4XWhkuPkJxOJyPEx4U2CUfN.jpg"
  },
  {
    id: "15",
    titulo: "O Show de Truman",
    sinopse: "Um vendedor de seguros descobre que toda a sua vida é, na verdade, um reality show transmitido em rede nacional de televisão 24 horas por dia desde o seu nascimento.",
    genero: "Drama, Comédia",
    ano: 1998,
    diretor: "Peter Weir",
    elenco: "Jim Carrey, Laura Linney, Ed Harris",
    avaliacao: 8.2,
    posterUrl: "https://image.tmdb.org/t/p/w500/3mEoGWyJCZTSoYyjFD3gFd6hzU4.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/aCHn2TXYJfzPXQKA6r9mKPbMlUB.jpg"
  },
  {
    id: "16",
    titulo: "Cidade de Deus",
    sinopse: "Nas favelas do Rio de Janeiro de 1970, dois rapazes seguem caminhos diferentes: um se esforça para se tornar um fotógrafo profissional, enquanto o outro se torna um ambicioso traficante de drogas.",
    genero: "Drama, Policial",
    ano: 2002,
    diretor: "Fernando Meirelles, Kátia Lund",
    elenco: "Alexandre Rodrigues, Leandro Firmino, Seu Jorge",
    avaliacao: 8.6,
    posterUrl: "https://image.tmdb.org/t/p/w500/gfnXixcGC060QcG6JPxN6AMdVsq.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/uvitbjFU4JqvMwIkMWHp69bmUzG.jpg"
  },
  {
    id: "17",
    titulo: "O Labirinto do Fauno",
    sinopse: "Na Espanha fascista de 1944, a jovem enteada de um sádico oficial do exército busca refúgio em um labirinto de fantasia misterioso e perigoso governado por um fauno lendário.",
    genero: "Fantasia, Drama, Guerra",
    ano: 2006,
    diretor: "Guillermo del Toro",
    elenco: "Ivana Baquero, Sergi López, Maribel Verdú",
    avaliacao: 8.2,
    posterUrl: "https://image.tmdb.org/t/p/w500/5hMcZCR8qpJzeebm38Zi68XwcoA.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/6G6nqSW9S7EHA9HrYl0Z8uo2H7f.jpg"
  },
  {
    id: "18",
    titulo: "Gladiador",
    sinopse: "Um ex-general romano busca vingança contra o imperador corrupto que assassinou sua família e o enviou para a escravidão nas arenas de gladiadores.",
    genero: "Ação, Aventura, Drama",
    ano: 2000,
    diretor: "Ridley Scott",
    elenco: "Russell Crowe, Joaquin Phoenix, Connie Nielsen",
    avaliacao: 8.5,
    posterUrl: "https://image.tmdb.org/t/p/w500/4DUClyGA6OqjXv6yC0Imf6THGfp.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/jhk6D8pim3yaByu1801kMoxXFaX.jpg"
  },
  {
    id: "19",
    titulo: "Vingadores: Ultimato",
    sinopse: "Após os eventos devastadores de Guerra Infinita, a aliança de super-heróis sobreviventes se reúne mais uma vez para tentar reverter as ações de Thanos e restaurar o equilíbrio do universo.",
    genero: "Ação, Ficção Científica, Aventura",
    ano: 2019,
    diretor: "Anthony Russo, Joe Russo",
    elenco: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
    avaliacao: 8.4,
    posterUrl: "https://image.tmdb.org/t/p/w500/9fRX8UKlIW7Lb9GqNsJVakWWFCi.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"
  },
  {
    id: "20",
    titulo: "Star Wars: Episódio V - O Império Contra-Ataca",
    sinopse: "Após a destruição da Estrela da Morte, a Aliança Rebelde é perseguida pelo Império Galáctico nas planícies geladas de Hoth, enquanto Luke Skywalker treina com o Grão-Mestre Yoda.",
    genero: "Ficção Científica, Aventura, Fantasia",
    ano: 1980,
    diretor: "Irvin Kershner",
    elenco: "Mark Hamill, Harrison Ford, Carrie Fisher",
    avaliacao: 8.7,
    posterUrl: "https://image.tmdb.org/t/p/w500/dLGT8b4Ut10z44uYLaip4QiwKta.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/k9pshruhCpJAdH9RaGJO6jaWQ4X.jpg"
  },
  {
    id: "21",
    titulo: "De Volta para o Futuro",
    sinopse: "Marty McFly, um estudante adolescente comum, é acidentalmente enviado trinta anos de volta no tempo em um carro esporte DeLorean modificado por um cientista excêntrico.",
    genero: "Ficção Científica, Aventura, Comédia",
    ano: 1985,
    diretor: "Robert Zemeckis",
    elenco: "Michael J. Fox, Christopher Lloyd, Lea Thompson",
    avaliacao: 8.5,
    posterUrl: "https://image.tmdb.org/t/p/w500/i996T0lI1fGtFEowiH3V6eZthL0.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/5bzPWQ2dFUl2aZKkp7ILJVVkRed.jpg"
  },
  {
    id: "22",
    titulo: "O Silêncio dos Inocentes",
    sinopse: "Uma jovem estagiária do FBI busca a ajuda de um psiquiatra brilhante e assassino canibal encarcerado, Hannibal Lecter, para capturar outro assassino em série que esfola suas vítimas.",
    genero: "Suspense, Policial, Drama",
    ano: 1991,
    diretor: "Jonathan Demme",
    elenco: "Jodie Foster, Anthony Hopkins, Lawrence A. Bonney",
    avaliacao: 8.6,
    posterUrl: "https://image.tmdb.org/t/p/w500/9IflTrxN8yw44ZxhfvJPziGzGHM.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/aYcnDyLMnpKce1FOYUpZrXtgUye.jpg"
  },
  {
    id: "23",
    titulo: "O Iluminado",
    sinopse: "Uma família se muda para um hotel isolado durante o inverno, onde uma presença espiritual sinistra influencia o pai a cometer atos violentos contra sua esposa e filho.",
    genero: "Terror, Drama, Suspense",
    ano: 1980,
    diretor: "Stanley Kubrick",
    elenco: "Jack Nicholson, Shelley Duvall, Danny Lloyd",
    avaliacao: 8.4,
    posterUrl: "https://image.tmdb.org/t/p/w500/47BdQqDWnj3VIzpH9bd2agho2PN.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/mmd1HnuvAzFc4iuVJcnBrhDNEKr.jpg"
  },
  {
    id: "24",
    titulo: "Psicose",
    sinopse: "Uma secretária foge com o dinheiro roubado de seu patrão e se hospeda em um motel isolado administrado por um jovem misterioso sob a influência de sua mãe dominadora.",
    genero: "Terror, Suspense, Mistério",
    ano: 1960,
    diretor: "Alfred Hitchcock",
    elenco: "Anthony Perkins, Janet Leigh, Vera Miles",
    avaliacao: 8.5,
    posterUrl: "https://image.tmdb.org/t/p/w500/oC2iYT2on8c2iZnehah1l6AWqGu.jpg",
    bannerUrl: "https://image.tmdb.org/t/p/w1280/mufF1aYvwdpKerhq5R1YrVcbJLY.jpg"
  }
];

// Rota GET para listar todos os filmes
router.get('/movies', (req, res) => {
  res.json(movies);
});

// Rota GET para obter detalhes de um filme específico
router.get('/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === req.params.id);
  if (!movie) {
    return res.status(404).json({ error: "Filme não encontrado" });
  }
  res.json(movie);
});

module.exports = router;
