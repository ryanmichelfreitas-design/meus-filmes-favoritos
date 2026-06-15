/* ============================================================
   CineStream — JavaScript
   ============================================================ */

'use strict';

/* ---------- Base de dados dos filmes ---------- */
const MOVIES_DB = {
  coringa: {
    title: 'Coringa',
    year: 2019,
    duration: '2h 2min',
    genre: 'Drama · Crime · Suspense',
    rating: '8.4',
    director: 'Todd Phillips',
    cast: 'Joaquin Phoenix, Robert De Niro, Zazie Beetz',
    description:
      'Em Gotham City, o comediante fracassado Arthur Fleck embarca em uma espiral descendente de revolução e crime sangrento. Ignorado pela sociedade, Arthur encontra no caos a única forma de ser visto. Uma origem sombria e perturbadora do vilão mais icônico dos quadrinhos.',
    embedUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY?autoplay=1&rel=0&modestbranding=1',
  },
  batman: {
    title: 'Batman: O Cavaleiro das Trevas',
    year: 2008,
    duration: '2h 32min',
    genre: 'Ação · Crime · Drama',
    rating: '9.0',
    director: 'Christopher Nolan',
    cast: 'Christian Bale, Heath Ledger, Aaron Eckhart',
    description:
      'Batman enfrenta o Coringa, um criminoso caótico que aterroriza Gotham City de forma implacável. Com Heath Ledger em uma atuação lendária, o filme redefine o gênero de super-heróis.',
    embedUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY?autoplay=1&rel=0&modestbranding=1',
  },
  ultimato: {
    title: 'Vingadores: Ultimato',
    year: 2019,
    duration: '3h 1min',
    genre: 'Ação · Aventura · Ficção Científica',
    rating: '8.4',
    director: 'Anthony e Joe Russo',
    cast: 'Robert Downey Jr., Chris Evans, Mark Ruffalo',
    description:
      'Os Vingadores remanescentes se unem para reverter as ações de Thanos e restaurar o universo. O épico desfecho de mais de uma década de filmes da Marvel Cinematic Universe.',
    embedUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c?autoplay=1&rel=0&modestbranding=1',
  },
  interestelar: {
    title: 'Interestelar',
    year: 2014,
    duration: '2h 49min',
    genre: 'Ficção Científica · Drama · Aventura',
    rating: '8.6',
    director: 'Christopher Nolan',
    cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    description:
      'Um grupo de exploradores viaja por um buraco de minhoca no espaço para garantir a sobrevivência da humanidade. Uma jornada épica que explora os limites do tempo, espaço e amor.',
    embedUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1&rel=0&modestbranding=1',
  },
  parasita: {
    title: 'Parasita',
    year: 2019,
    duration: '2h 12min',
    genre: 'Drama · Suspense · Comédia Negra',
    rating: '8.5',
    director: 'Bong Joon-ho',
    cast: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong',
    description:
      'Uma família pobre se infiltra na vida de uma família rica, com consequências imprevisíveis. Vencedor de quatro Oscars, incluindo Melhor Filme — o primeiro filme não-inglês a conquistar o prêmio.',
    embedUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY?autoplay=1&rel=0&modestbranding=1',
  },
  chefao: {
    title: 'O Poderoso Chefão',
    year: 1972,
    duration: '2h 55min',
    genre: 'Drama · Crime',
    rating: '9.2',
    director: 'Francis Ford Coppola',
    cast: 'Marlon Brando, Al Pacino, James Caan',
    description:
      'A saga da família Corleone, uma das mais poderosas famílias da máfia americana. Considerado um dos maiores filmes já produzidos, é um clássico atemporal do cinema mundial.',
    embedUrl: 'https://www.youtube.com/embed/sY1S34973zA?autoplay=1&rel=0&modestbranding=1',
  },
};

/* ---------- Elementos do DOM ---------- */
const modal         = document.getElementById('movieModal');
const modalIframe   = document.getElementById('modalIframe');
const modalDetails  = document.getElementById('modalDetails');
const searchInput   = document.getElementById('searchInput');
const searchBtn     = document.getElementById('searchBtn');
const filterBtns    = document.querySelectorAll('.filter-btn');
const movieCards    = document.querySelectorAll('.movie-card');

/* ============================================================
   MODAL — Abrir / Fechar
   ============================================================ */
function openModal(movieId) {
  const movie = MOVIES_DB[movieId];
  if (!movie) return;

  /* Preenche o iframe com autoplay */
  modalIframe.src = movie.embedUrl;

  /* Preenche os detalhes */
  modalDetails.innerHTML = `
    <h2>${movie.title}</h2>
    <div class="meta">
      <span class="rating">⭐ ${movie.rating}</span>
      <span>${movie.year}</span>
      <span>${movie.duration}</span>
      <span>${movie.genre}</span>
    </div>
    <p><strong style="color:#fff">Diretor:</strong> ${movie.director}</p>
    <p style="margin-top:4px"><strong style="color:#fff">Elenco:</strong> ${movie.cast}</p>
    <p style="margin-top:12px">${movie.description}</p>
  `;

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  /* Para o vídeo removendo o src */
  setTimeout(() => {
    modalIframe.src = '';
  }, 300);
  document.body.style.overflow = '';
}

/* Fechar com tecla Escape */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ============================================================
   FILTROS DE CATEGORIA
   ============================================================ */
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    /* Atualiza botão ativo */
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    movieCards.forEach((card) => {
      const genre = card.dataset.genre;
      const match = filter === 'all' || genre === filter;

      if (match) {
        card.style.display = '';
        card.style.animation = 'none';
        /* Força reflow para reiniciar animação */
        void card.offsetWidth;
        card.style.animation = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ============================================================
   BUSCA DE FILMES
   ============================================================ */
function performSearch() {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    /* Mostra todos se a busca estiver vazia */
    movieCards.forEach((card) => {
      card.style.display = '';
    });
    return;
  }

  movieCards.forEach((card) => {
    const title = card.querySelector('.movie-card__title')?.textContent.toLowerCase() || '';
    const desc  = card.querySelector('.movie-card__desc')?.textContent.toLowerCase()  || '';
    const tags  = Array.from(card.querySelectorAll('.tag'))
                       .map((t) => t.textContent.toLowerCase())
                       .join(' ');

    const match = title.includes(query) || desc.includes(query) || tags.includes(query);
    card.style.display = match ? '' : 'none';
  });
}

searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') performSearch();
});

/* Busca em tempo real com debounce */
let searchTimeout;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(performSearch, 300);
});

/* ============================================================
   CARD — Clique abre o modal
   ============================================================ */
movieCards.forEach((card) => {
  card.addEventListener('click', (e) => {
    /* Ignora clique nos botões internos (já têm onclick) */
    if (e.target.closest('.movie-card__play')) return;
    const movieId = card.dataset.id;
    if (movieId) openModal(movieId);
  });
});

/* ============================================================
   ATIVAR IFRAME AO HOVER (para preview)
   ============================================================ */
movieCards.forEach((card) => {
  const iframe = card.querySelector('.movie-card__iframe');
  if (!iframe) return;

  card.addEventListener('mouseenter', () => {
    if (iframe) iframe.style.pointerEvents = 'none';
  });
});

/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  console.log('%c🎬 CineStream carregado com sucesso!', 'color:#e50914;font-weight:bold;font-size:14px;');
});
