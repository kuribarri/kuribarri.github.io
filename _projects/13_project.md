---
layout: page
title: Donde habita la esencia (Libro)
description: El potencial del marketing sensorial aplicado a la aromatización. Este libro descubre el mundo del perfume y la aromatización de espacios desde una perspectiva que une ciencia, creatividad y conocimiento.
img: assets/img/0000/2026-09-13-donde-habita-la-esencia.webp
importance: 2
category: libros
---

<style>
  .ficha-libro {
    background-color: var(--global-bg-color);
    border: 1px solid var(--global-divider-color);
    border-left: 4px solid #0979b5;
    border-radius: 8px;
    padding: 1.5rem;
    margin: 2rem 0;
  }
  .ficha-label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--global-text-color-muted);
    font-weight: 600;
    display: block;
    margin-bottom: 0.25rem;
  }
  .ficha-value {
    font-weight: 600;
    color: var(--global-text-color);
    font-size: 0.95rem;
  }
  .btn-leer {
    background-color: transparent !important;
    color: #0979b5 !important;
    padding: 10px 36px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border-radius: 999px;
    text-decoration: none;
    display: inline-block;
    transition: all 0.3s ease;
    border: 1.5px solid #0979b5 !important;
  }
  .btn-leer:hover {
    background-color: #99cfed !important;
    color: #ffffff !important;
    transform: translateY(-2px);
  }
  
  /* CARRUSEL CON FLECHAS NEGRAS VISIBLES */
  .carrusel-wrapper {
    position: relative;
    max-width: 500px;
    margin: 0 auto;
  }
  .carrusel-libro {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    gap: 1rem;
    padding: 1rem 0;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .carrusel-libro::-webkit-scrollbar {
    display: none;
  }
  .carrusel-slide {
    flex: 0 0 100%;
    scroll-snap-align: center;
    text-align: center;
  }
  .carrusel-slide img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
  /* Estilos de las flechas */
  .carrusel-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(255, 255, 255, 0.9) !important;
    color: #000000 !important; /* FLECHA NEGRA FORZADA */
    border: 2px solid #000000 !important;
    border-radius: 50%;
    width: 44px;
    height: 44px;
    font-size: 1.5rem;
    font-weight: bold;
    cursor: pointer;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  }
  .carrusel-btn:hover {
    background-color: #000000 !important;
    color: #ffffff !important;
  }
  .carrusel-btn.prev { left: -20px; }
  .carrusel-btn.next { right: -20px; }
  
  /* Ajuste para móviles: las flechas se meten un poco para no salirse de la pantalla */
  @media (max-width: 576px) {
    .carrusel-btn.prev { left: 0; }
    .carrusel-btn.next { right: 0; }
  }
</style>

<!-- 1. FICHA DEL LIBRO -->
<div class="ficha-libro">
  <div class="row">
    <div class="col-12 mb-3 pb-3" style="border-bottom: 1px solid var(--global-divider-color);">
        <span style="font-size: 1.1rem; font-weight: 700; color: var(--global-text-color); display: inline-flex; align-items: center; gap: 0.4rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22c-2-3-4-6-4-10 0-3 2-6 4-8 2 2 4 5 4 8 0 4-2 7-4 10z" />
                <line x1="12" y1="22" x2="12" y2="10" />
                <circle cx="12" cy="8" r="1.5" />
             </svg>
            Autor: Pedro Uribarri
        </span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Idioma</span>
      <span class="ficha-value">Castellano</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">ISBN</span>
      <span class="ficha-value">978-84-09-91709-9</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Páginas</span>
      <span class="ficha-value">240</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Lanzamiento</span>
      <span class="ficha-value">23/07/2026</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Formato</span>
      <span class="ficha-value">Impreso / Papel</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Encuadernación</span>
      <span class="ficha-value">Tapa blanda</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Dimensiones</span>
      <span class="ficha-value">23 × 15 cm</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Peso</span>
      <span class="ficha-value">500 g</span>
    </div>
    <div class="col-6 col-md-4 mb-3">
      <span class="ficha-label">Tiempo de lectura</span>
      <span class="ficha-value">03:40</span>
    </div>
  </div>
  <div class="row mt-3">
    <div class="col-12 text-center">
      <a href="#carrusel-preview" class="btn-leer">LEER VISTA PREVIA</a>
    </div>
  </div>
</div>

---

<!-- 2. SINOPSIS -->
### Sinopsis

Perfumar el aire es un arte milenario capaz de crear experiencias que despiertan emociones, evocan recuerdos y transforman la percepción de un lugar. Este libro descubre el mundo del perfume y la aromatización de espacios desde una perspectiva que une ciencia, creatividad y conocimiento. Conocerás la historia de las fragancias y los ambientadores, las bases químicas de los aromas y las principales técnicas de aromatización. Descubrirás cómo se crean y utilizan las composiciones olfativas.

El aroma es poder. El olfato influye en nuestras emociones, percepciones y decisiones, y el marketing olfativo se ha convertido en una herramienta clave para crear experiencias memorables, enriquecer experiencias y reforzar la identidad de una marca.

<!-- 3. IMÁGENES DE PORTADA Y CONTRAPORTADA -->
<div class="row justify-content-center mt-4 mb-4">
  <div class="col-6 col-md-4 text-center mb-3">
    {% include figure.liquid path="assets/img/0000/2026-09-13-donde-habita-la-esencia.webp" class="img-fluid rounded shadow-sm" style="max-width: 280px; height: auto;" zoomable=true %}
  </div>
  <div class="col-6 col-md-4 text-center mb-3">
    {% include figure.liquid path="assets/img/0000/2026-09-13-contraportada-DHLE.webp" class="img-fluid rounded shadow-sm" style="max-width: 280px; height: auto;" zoomable=true %}
  </div>
</div>

Con explicaciones claras, consejos prácticos y ejemplos, esta obra está dirigida a emprendedores y profesionales del marketing, el branding, la comunicación, el perfume y la aromatización. También está pensada para quienes sienten pasión por el mundo de las fragancias y quieren comprender y aprovechar su poder. Descubre cómo convertir un aroma en una experiencia y hacer del olfato una herramienta para conectar, emocionar y diferenciar.

Pedro Uribarri es técnico perfumista y profesional en química, nacido en el seno de una familia profundamente vinculada al mundo del perfume. Su infancia transcurrió entre los aromas de una perfumería clásica del siglo pasado, donde descubrió desde muy joven los secretos de este arte. Con una trayectoria profesional que se remonta a los años ochenta y décadas de experiencia en la creación de fragancias y ambientadores, ha trabajado para reconocidas marcas y desarrollado su propia línea. Su conocimiento de la tradición perfumista de Francia e Italia lo ha consolidado como un experto en este campo.

---

<!-- 4. CARRUSEL DE VISTA PREVIA CON FLECHAS NEGRAS -->
<div id="carrusel-preview" style="margin-top: 3rem; text-align: center;">
  <h3 style="margin-bottom: 1rem; color: var(--global-text-color);">Hojea las primeras páginas</h3>
  <p style="color: var(--global-text-color-muted); margin-bottom: 1.5rem; font-size: 0.9rem;">(Desliza con el dedo en el móvil o usa las flechas en el ordenador)</p>
  
  <div class="carrusel-wrapper">
    <button class="carrusel-btn prev" onclick="moverCarrusel(-1)" aria-label="Página anterior">❮</button>
    
    <div class="carrusel-libro" id="miCarrusel">
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-1.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 1</p>
      </div>
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-2.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 2</p>
      </div>
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-3.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 3</p>
      </div>
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-4.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 4</p>
      </div>
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-5.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 5</p>
      </div>
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-6.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 6</p>
      </div>
      <div class="carrusel-slide">
        {% include figure.liquid path="assets/img/0000/pagina-7.webp" class="img-fluid" %}
        <p style="margin-top: 0.5rem; color: var(--global-text-color-muted); font-size: 0.9rem; font-weight: 600;">Página 7</p>
      </div>
    </div>
    
    <button class="carrusel-btn next" onclick="moverCarrusel(1)" aria-label="Página siguiente">❯</button>
  </div>
  
  <div style="margin-top: 2.5rem;">
    <a href="https://www.pedrouribarri.com/" target="_blank" class="btn-leer">Comprar libro completo</a>
  </div>
</div>

<!-- Script mínimo y seguro para mover el carrusel con las flechas -->
<script>
  function moverCarrusel(direccion) {
    const carrusel = document.getElementById('miCarrusel');
    const anchoSlide = carrusel.querySelector('.carrusel-slide').offsetWidth + 16; // 16px es el gap
    carrusel.scrollBy({ left: direccion * anchoSlide, behavior: 'smooth' });
  }
</script>