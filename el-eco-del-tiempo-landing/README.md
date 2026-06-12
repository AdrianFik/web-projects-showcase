# El Eco del Tiempo - Landing Page Oficial de la Novela

Este es el repositorio de la landing page oficial para la promoción y lectura del primer capítulo de la novela de ciencia ficción y misterio **"El Eco del Tiempo"** escrita por Adrián C. (Web de Ejemplo/Demostración).

La página cuenta con un diseño inmersivo y un lector interactivo que simula la lectura digital del primer capítulo del libro, permitiendo ajustar el tamaño del texto y navegar entre páginas.

## Stack Tecnológico

- **Herramientas de Construcción**: Vite (Vanilla JS)
- **Frontend**: HTML5 Semántico y CSS3 estructurado (Mobile-first, diseño responsivo, tipografías premium desde Google Fonts)
- **Lógica e Interactividad**: JavaScript (ES modules) para la simulación del lector interactivo y los controles de visualización

## Estructura de Carpetas

- `index.html`: Estructura y marcado semántico de la landing page.
- `src/`:
  - `main.js`: Lógica del lector interactivo, cambio de tamaño de fuente, y efectos del scroll.
  - `style.css`: Estilos visuales del tema oscuro, el efecto mockup del libro en 3D, y adaptabilidad móvil.
- `public/`:
  - `cover.png`: Arte de portada oficial de la novela (imagen de ejemplo).

## Configuración y Desarrollo

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar el servidor de desarrollo local**:
   ```bash
   npm run dev
   ```

3. **Compilar para producción**:
   ```bash
   npm run build
   ```

## Características de Diseño
- **Estilo Visual**: Paleta de colores oscuros evocando misterio, astrofísica y el espacio temporal.
- **Lector Interactivo**: Simulación interactiva que permite al usuario leer el primer capítulo en primicia de forma cómoda.
- **Efecto de Portada en 3D**: Simulación realista del lomo y portada física del libro usando sombras y transformaciones CSS.
