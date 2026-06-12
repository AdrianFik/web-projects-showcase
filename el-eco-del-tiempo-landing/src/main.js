import './style.css';

// --- CHAPTER READER LOGIC ---
const chapterPages = [
  // Page 1 Content
  `<p class="dropcap">El pitido inicial del receptor sonó exactamente a las 03:14 de la madrugada, la hora en que los milagros y las tragedias suelen pasar desapercibidos. Lucas Vance no estaba durmiendo; a sus cincuenta y ocho años, el sueño se había convertido en un huésped caprichoso que rara vez lo visitaba más de tres horas seguidas.</p>
   <p>Frente a las pantallas del observatorio privado que había construido en los restos de su antiguo establo, la línea verde del osciloscopio bailaba de manera frenética. No era el zumbido habitual del fondo cósmico de microondas ni la estática de un satélite de comunicaciones defectuoso. Era un patrón. Nueve pulsaciones cortas, tres largas, seguidas de un silencio sepulcral de exactos sesenta segundos.</p>
   <p>—Imposible —murmuró, restregándose los ojos cansados.</p>
   <p>Lucas estiró la mano hacia su taza de café frío, pero sus dedos rozaron el borde y la volcaron sobre el escritorio. El líquido oscuro comenzó a extenderse rápidamente, devorando sus anotaciones sobre física de partículas. Maldijo en voz baja y buscó un trozo de papel para secarlo, pero al mirar sus manos se quedó helado.</p>
   <p>Sus manos estaban completamente limpias. Secas. Y la taza de café seguía intacta, a unos centímetros de distancia, humeante y llena. Sin embargo, el olor a café derramado ya flotaba en el aire del establo.</p>
   <p>Un segundo después, su codo izquierdo golpeó involuntariamente la taza, volcando el café sobre las notas. Lucas contempló el desastre con una extraña mezcla de terror y resignación. No era un 'déjà vu'. Era algo peor. Había recordado el accidente con precisión quirúrgica exactamente quince segundos antes de que ocurriera.</p>
   <p>—Está volviendo a pasar —susurró, sintiendo un escalofrío que le recorrió la columna vertebral.</p>
   <p>El monitor emitió un crujido estático y la voz grabada comenzó a reproducirse a través del sintetizador. No era una voz metálica ni fría. Era una voz humana, trémula, cansada. Y, sobre todo, terriblemente familiar. Era la suya propia, pero con el desgaste de quien ha vivido treinta inviernos más.</p>
   <p><em>"Lucas. Si estás escuchando esto, significa que el proyecto Cronos ha tenido éxito. Y también significa que te quedan exactamente setenta y dos horas para cambiar el final..."</em></p>`,
  
  // Page 2 Content
  `<p>—¿Lucas? —la voz volvió a resonar, esta vez más clara, libre de la estática intermitente—. Si estás ahí, apaga el receptor de microondas ahora. Tienes que cortar la señal. Nos están rastreando.</p>
   <p>Lucas sintió que las piernas le fallaban. Se dejó caer en su silla de cuero desgastada. Aquella voz... no cabía duda. Era idéntica a su propia voz cuando intentaba hablar bajo presión, con esa leve vacilación en las consonantes velares. Pero él tenía cincuenta y ocho años, y aquella grabación sonaba cansada, como la de un anciano al final del camino.</p>
   <p>—¿Quién eres? —logró articular Lucas hacia el micrófono de su consola de comunicaciones, aunque sabía que era inútil. Si la señal provenía del futuro, no podía establecer un diálogo directo en tiempo real. O al menos, eso dictaban las leyes de la física que él había enseñado en la universidad.</p>
   <p>—Sé lo que estás pensando —continuó la transmisión—. Estás buscando tu taza de café derramada. Estás intentando comprender por qué la recordaste antes de que cayera. No es una premonición, Lucas. Es que ya has vivido este momento. Cientos de veces.</p>
   <p>La detective Sarah Croft contemplaba la pantalla desde el umbral de la puerta del establo. Había seguido la pista de las fluctuaciones de energía de la red local, esperando encontrar un servidor ilegal de criptomonedas o un transmisor pirata. Lo que encontró fue a un físico de renombre hablando con un fantasma.</p>
   <p>—Doctor Vance —dijo ella, desenfundando con calma su placa federal—. Queda detenido por violación de los protocolos de seguridad de telecomunicaciones del Estado.</p>
   <p>Lucas ni siquiera se giró. Se limitó a apuntar hacia la línea verde del osciloscopio, que ahora formaba una espiral perfecta tridimensional en la pantalla holográfica.</p>
   <p>—Llega tarde, detective —dijo Lucas, sonriendo con tristeza—. En quince segundos, usted va a recibir una llamada de su central diciéndole que el cielo de Washington se ha vuelto de color púrpura. And then you will ask for my help.</p>
   <p>El teléfono en el cinturón de Sarah Croft empezó a sonar.</p>`
];

let currentPageIndex = 0;
let currentFontSize = 1.1; // in rem

const readerTextBox = document.getElementById('reader-text-box');
const nextPageBtn = document.getElementById('btn-next-page');
const pageNumberLabel = document.querySelector('.page-number');

function updatePage() {
  if (!readerTextBox || !nextPageBtn || !pageNumberLabel) return;
  
  // Fade out effect
  readerTextBox.style.opacity = 0;
  
  setTimeout(() => {
    readerTextBox.innerHTML = chapterPages[currentPageIndex];
    pageNumberLabel.textContent = `Página ${currentPageIndex + 1} de ${chapterPages.length}`;
    
    if (currentPageIndex === chapterPages.length - 1) {
      nextPageBtn.innerHTML = 'Volver al Inicio &larr;';
    } else {
      nextPageBtn.innerHTML = 'Siguiente Página &rarr;';
    }
    
    // Scroll to top of the reader
    readerTextBox.scrollTop = 0;
    
    // Fade in effect
    readerTextBox.style.opacity = 1;
  }, 250);
}

if (nextPageBtn) {
  nextPageBtn.addEventListener('click', () => {
    if (currentPageIndex === chapterPages.length - 1) {
      currentPageIndex = 0;
    } else {
      currentPageIndex++;
    }
    updatePage();
  });
}

// --- FONT SIZE CONTROLS ---
const zoomInBtn = document.getElementById('btn-zoom-in');
const zoomOutBtn = document.getElementById('btn-zoom-out');

if (zoomInBtn && zoomOutBtn && readerTextBox) {
  zoomInBtn.addEventListener('click', () => {
    if (currentFontSize < 1.5) {
      currentFontSize += 0.1;
      readerTextBox.style.fontSize = `${currentFontSize}rem`;
    }
  });

  zoomOutBtn.addEventListener('click', () => {
    if (currentFontSize > 0.95) {
      currentFontSize -= 0.1;
      readerTextBox.style.fontSize = `${currentFontSize}rem`;
    }
  });
}

// --- SCROLL ANIMATION & HEADER EFFECTS ---
const header = document.getElementById('site-header');

window.addEventListener('scroll', () => {
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      header.style.padding = '0.75rem 0';
      header.style.boxShadow = 'var(--shadow-md)';
    } else {
      header.classList.remove('scrolled');
      header.style.padding = '1.25rem 0';
      header.style.boxShadow = 'none';
    }
  }
});

// Setup some CSS styles for JavaScript transitions dynamically
if (readerTextBox) {
  readerTextBox.style.transition = 'opacity 0.25s ease, font-size 0.2s ease';
}

// Intersection Observer for nice scroll fade-in effects
const revealElements = document.querySelectorAll('.review-card, .format-card, .synopsis-quote, .author-container');

const revealCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
};

const revealObserver = new IntersectionObserver(revealCallback, {
  root: null,
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
  revealObserver.observe(el);
});
