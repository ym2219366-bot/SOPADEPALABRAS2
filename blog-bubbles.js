/* =============================================================
   blog-bubbles.js — SopadePalabras
   Injects the 10-article bubble bar into any page that includes:
     <div id="blog-bubbles-mount"></div>
     <script src="../blog-bubbles.js"></script>
   For pages in the ROOT (not in /blog/), use:
     <script src="blog-bubbles.js"></script>
   and set data-root="true" on the mount div.
   ============================================================= */

(function () {
  const mount = document.getElementById('blog-bubbles-mount');
  if (!mount) return;

  // Detect if we're in a subfolder (/blog/, /flags/, /puzzles/)
  // so we can build correct relative paths
  const depth = (window.location.pathname.match(/\//g) || []).length;
  const isSubfolder = depth >= 3; // e.g. /sopadePalabras/blog/article.html
  const blogBase = isSubfolder ? '../blog/' : 'blog/';

  const ARTICLES = [
    {
      slug: '10-palabras-espanol',
      emoji: '🔤',
      bg: 'linear-gradient(135deg,#FFF3DE,#FFE0A0)',
      tagClass: 'tag-learn',
      tagLabel: 'Aprender / Learn',
      titleEs: '10 Palabras Españolas Que Cambiarán Tu Vida',
      titleEn: '10 Spanish Words That Will Change Your Life',
    },
    {
      slug: 'scrabble-espanol',
      emoji: '🎲',
      bg: 'linear-gradient(135deg,#E8F8F6,#B2EDE8)',
      tagClass: 'tag-game',
      tagLabel: 'Juego / Game',
      titleEs: 'Scrabble en Español: Trucos Para Ganar Siempre',
      titleEn: 'Spanish Scrabble: Tricks to Always Win',
    },
    {
      slug: 'palabras-mas-largas',
      emoji: '📏',
      bg: 'linear-gradient(135deg,#FBEAF0,#F7C5D8)',
      tagClass: 'tag-fun',
      tagLabel: 'Curioso / Fun',
      titleEs: 'Las Palabras Más Largas del Español — ¡Son Monstruosas!',
      titleEn: "The Longest Words in Spanish — They're Monsters!",
    },
    {
      slug: 'wordle-espanol',
      emoji: '🟩',
      bg: 'linear-gradient(135deg,#F3FBDE,#C8EF88)',
      tagClass: 'tag-game',
      tagLabel: 'Juego / Game',
      titleEs: 'Cómo Ganar Wordle en Español en 3 Intentos',
      titleEn: 'How to Win Spanish Wordle in 3 Tries',
    },
    {
      slug: 'adultos-mayores-palabras',
      emoji: '🧓',
      bg: 'linear-gradient(135deg,#EEF3FF,#BDD0FF)',
      tagClass: 'tag-tips',
      tagLabel: 'Consejos / Tips',
      titleEs: 'Juegos de Palabras Para Mantener la Mente Activa',
      titleEn: 'Word Games to Keep the Mind Sharp at Any Age',
    },
    {
      slug: 'autism-palabras',
      emoji: '🌈',
      bg: 'linear-gradient(135deg,#FFF3DE,#FFD580)',
      tagClass: 'tag-tips',
      tagLabel: 'Consejos / Tips',
      titleEs: 'Juegos de Letras y Autismo: Una Herramienta Poderosa',
      titleEn: 'Letter Games & Autism: A Powerful Learning Tool',
    },
    {
      slug: 'gato-palabras',
      emoji: '🐱',
      bg: 'linear-gradient(135deg,#FBEAF0,#F9A8C9)',
      tagClass: 'tag-fun',
      tagLabel: 'Curioso / Fun',
      titleEs: '¿Por Qué Los Gatos Se Llaman Gatos?',
      titleEn: 'Why Are Cats Called "Gatos"? Animal Word Histories',
    },
    {
      slug: 'comodines-scrabble',
      emoji: '⭐',
      bg: 'linear-gradient(135deg,#E8F8F6,#7FE3D8)',
      tagClass: 'tag-game',
      tagLabel: 'Juego / Game',
      titleEs: 'El Poder Secreto del Comodín: Guía Definitiva',
      titleEn: 'The Secret Power of the Wildcard: Ultimate Guide',
    },
    {
      slug: 'spanglish',
      emoji: '🇺🇸🇲🇽',
      bg: 'linear-gradient(135deg,#FFF3DE,#F9C46B)',
      tagClass: 'tag-culture',
      tagLabel: 'Cultura / Culture',
      titleEs: 'Spanglish: Cuando Dos Idiomas Se Enamoran',
      titleEn: 'Spanglish: When Two Languages Fall in Love',
    },
    {
      slug: 'sopa-de-letras-historia',
      emoji: '📜',
      bg: 'linear-gradient(135deg,#F3FBDE,#AEDE60)',
      tagClass: 'tag-culture',
      tagLabel: 'Cultura / Culture',
      titleEs: '¿Quién Inventó la Sopa de Letras? La Historia Sorprendente',
      titleEn: 'Who Invented the Word Search? The Surprising Story',
    },
  ];

  // Don't show the current article as a bubble
  const currentSlug = window.location.pathname.split('/').pop().replace('.html', '');
  const filtered = ARTICLES.filter(a => a.slug !== currentSlug);

  const bubblesHTML = filtered.map(a => `
    <a href="${blogBase}${a.slug}.html" class="bubble">
      <div class="bubble-img-placeholder" style="background:${a.bg};">${a.emoji}</div>
      <div class="bubble-body">
        <span class="bubble-tag ${a.tagClass}">${a.tagLabel}</span>
        <div class="bubble-title-es">${a.titleEs}</div>
        <div class="bubble-title-en">${a.titleEn}</div>
        <span class="bubble-cta">¡Leer! <span class="cta-en-sm">Read now</span></span>
      </div>
    </a>
  `).join('');

  mount.innerHTML = `
    <section class="blog-bar-section" aria-label="Más artículos del blog">
      <div class="blog-bar-header">
        <div class="blog-bar-es">📖 Del Blog / From the Blog</div>
        <div class="blog-bar-en">Articles, tips &amp; fun reads about Spanish, words &amp; language</div>
      </div>
      <div class="blog-bubbles">${bubblesHTML}</div>
    </section>
  `;
})();
