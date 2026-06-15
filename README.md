# 🎬 CineStream — Seus Filmes Favoritos

Um site estilo **YouTube/Netflix** com interface dark mode moderna, desenvolvido com **HTML5**, **CSS3** e **JavaScript vanilla**. Exibe filmes em cards com trailers incorporados via iframe do YouTube.

## ✨ Características

- ✅ **Design Responsivo** — Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Dark Mode Moderno** — Interface elegante inspirada em YouTube/Netflix
- ✅ **Cards de Filmes** — Cada filme exibido em um card com thumbnail, informações e trailer
- ✅ **Trailers em iframe** — Vídeos do YouTube incorporados diretamente nos cards
- ✅ **Modal Interativo** — Abre um player fullscreen ao clicar no filme
- ✅ **Filtros por Categoria** — Filtre filmes por gênero (Drama, Ação, Ficção Científica, etc.)
- ✅ **Busca em Tempo Real** — Pesquise filmes por título, descrição ou tags
- ✅ **Animações Suaves** — Transições e efeitos visuais polidos
- ✅ **Sem Dependências** — Apenas HTML, CSS e JavaScript puro

## 📁 Estrutura do Projeto

```
meus-filmes-favoritos/
├── index.html          # Estrutura HTML principal
├── style.css           # Estilos CSS (dark mode)
├── script.js           # Lógica JavaScript (filtros, busca, modal)
├── README.md           # Este arquivo
└── LICENSE             # Licença do projeto
```

## 🚀 Como Usar

### Localmente

1. Clone o repositório:
```bash
git clone https://github.com/ryanmichelfreitas-design/meus-filmes-favoritos.git
cd meus-filmes-favoritos
```

2. Abra o arquivo `index.html` no navegador:
```bash
# No macOS
open index.html

# No Linux
xdg-open index.html

# Ou simplesmente abra em seu navegador favorito
```

3. Ou use um servidor local:
```bash
# Python 3
python3 -m http.server 8000

# Node.js (se tiver http-server instalado)
npx http-server
```

## 🎨 Tecnologias Utilizadas

| Tecnologia | Descrição |
|-----------|-----------|
| **HTML5** | Estrutura semântica e acessibilidade |
| **CSS3** | Grid layout, flexbox, variáveis CSS, animações |
| **JavaScript** | DOM manipulation, event listeners, filtros e busca |
| **YouTube API** | Trailers incorporados via iframe |

## 📋 Funcionalidades Principais

### 1. **Hero Banner**
- Destaque do filme principal (Coringa)
- Botões de ação (Assistir Trailer, Adicionar à Lista)
- Background dinâmico com overlay

### 2. **Grade de Filmes**
- 6 filmes pré-carregados com trailers
- Cards responsivos com informações completas
- Efeito hover com botão de play

### 3. **Filtros por Categoria**
- Todos, Ação, Drama, Terror, Comédia, Ficção Científica
- Filtros funcionam em tempo real
- Animação suave ao alternar filtros

### 4. **Busca em Tempo Real**
- Pesquise por título, descrição ou tags
- Debounce para otimizar performance
- Resultados instantâneos

### 5. **Modal de Player**
- Abre ao clicar em qualquer filme
- Exibe trailer em fullscreen
- Informações completas do filme (diretor, elenco, sinopse)
- Fecha com ESC ou clicando no backdrop

## 🎬 Filmes Inclusos

| Filme | Ano | Gênero | Rating |
|-------|-----|--------|--------|
| Coringa | 2019 | Drama | ⭐ 8.4 |
| Batman: O Cavaleiro das Trevas | 2008 | Ação | ⭐ 9.0 |
| Vingadores: Ultimato | 2019 | Ação | ⭐ 8.4 |
| Interestelar | 2014 | Ficção Científica | ⭐ 8.6 |
| Parasita | 2019 | Drama | ⭐ 8.5 |
| O Poderoso Chefão | 1972 | Drama | ⭐ 9.2 |

## 🎯 Como Adicionar Novos Filmes

Edite o arquivo `script.js` e adicione um novo objeto à constante `MOVIES_DB`:

```javascript
const MOVIES_DB = {
  // ... filmes existentes ...
  seu_filme: {
    title: 'Título do Filme',
    year: 2024,
    duration: '2h 30min',
    genre: 'Gênero',
    rating: '8.5',
    director: 'Nome do Diretor',
    cast: 'Ator 1, Ator 2',
    description: 'Sinopse do filme...',
    embedUrl: 'https://www.youtube.com/embed/VIDEO_ID?autoplay=1&rel=0&modestbranding=1',
  },
};
```

Depois, adicione um novo card no HTML dentro da seção `.movies-grid`:

```html
<article class="movie-card" data-genre="genero" data-id="seu_filme">
  <!-- ... conteúdo do card ... -->
</article>
```

## 🎨 Paleta de Cores

```css
--bg-primary:    #0f0f0f   /* Fundo principal */
--bg-secondary:  #181818   /* Fundo secundário */
--accent:        #e50914   /* Vermelho Netflix */
--text-primary:  #ffffff   /* Texto principal */
--text-secondary:#aaaaaa   /* Texto secundário */
--gold:          #f5c518   /* Ouro para ratings */
```

## 📱 Responsividade

- **Desktop** (1024px+) — Grid com 3-4 colunas
- **Tablet** (768px-1023px) — Grid com 2-3 colunas
- **Mobile** (< 768px) — Grid com 1-2 colunas

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| `Enter` | Pesquisar filmes |
| `ESC` | Fechar modal |

## 🔧 Customização

### Alterar cores
Edite as variáveis CSS no arquivo `style.css`:
```css
:root {
  --accent: #e50914;        /* Mude a cor de destaque */
  --bg-primary: #0f0f0f;    /* Mude o fundo */
}
```

### Alterar fonte
Modifique a propriedade `font-family` em `body`:
```css
body {
  font-family: 'Sua Fonte', Arial, sans-serif;
}
```

## 📄 Licença

Este projeto está licenciado sob a [MIT License](LICENSE).

## 👨‍💻 Autor

Desenvolvido com ❤️ por **Ryan Michelfreitas**

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se livre para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests

---

**Aproveite o CineStream!** 🎬🍿
