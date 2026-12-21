<div align="center">

# 👽 BEN 10 UNIVERSE

### Enciclopedia interactiva del universo Ben 10

Una web oscura, futurista y tecnológica con un Omnitrix interactivo, base de datos alienígena, series, películas, videojuegos y cronología.

![HTML5](https://img.shields.io/badge/HTML5-0c7a2b?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-0c7a2b?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-5dff3b?style=for-the-badge&logo=javascript&logoColor=black)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-5dff3b?style=for-the-badge)
![Responsive](https://img.shields.io/badge/responsive-sí-0c7a2b?style=for-the-badge)

![Portada](docs/capturas/01-portada.jpg)

</div>

---

## ✨ Funcionalidades

| | Sección | Qué incluye |
|---|---|---|
| 🎬 | **Intro** | Vídeo de entrada con botón **Saltar intro** (abajo a la derecha) y control de sonido. |
| 🏠 | **Portada** | Título, subtítulo, botones de acción, Omnitrix girando sin parar y fondo tecnológico. |
| ⌚ | **Omnitrix interactivo** | Selector con 18 transformaciones: cambia con flechas, miniaturas o teclado (← →), animación de giro y botón **Transformar**. |
| 👽 | **Base de datos alienígena** | 18 fichas con especie, planeta, poderes, debilidad y primera aparición, con **buscador en vivo**. |
| 🧑‍🚀 | **Personajes** | Héroes, aliados y villanos con ficha emergente. |
| 📺 | **Series y temporadas** | Visor de las 5 etapas con años, temporadas, episodios y sinopsis. |
| 🎞️ | **Películas y especiales** | Cartelera horizontal con carteles, etiquetas de tipo y ficha de detalle. |
| 🎮 | **Videojuegos** | Biblioteca de 9 juegos con filtros por plataforma (PlayStation, Xbox, Nintendo, PC). |
| 🕒 | **Cronología** | Línea temporal luminosa con tarjetas alternas. |
| 🧭 | **Menú** | Barra flotante con submenús, sección activa resaltada y versión móvil. |

### Detalles de diseño
- Paleta **negro + verde Omnitrix + blanco**, con fondos hexagonales y de circuitos generados en SVG.
- Animaciones de entrada al hacer scroll, destellos de energía, efectos *hover* y transiciones.
- Respeta `prefers-reduced-motion` para quien prefiere menos movimiento.
- Accesible con teclado y con atributos ARIA en el selector, las pestañas y el buscador.
- 100 % estático: sin frameworks ni dependencias, funciona abriendo `index.html`.

---

## 📸 Capturas

### Intro y menú
![Intro](docs/capturas/00-intro.jpg)
![Menú](docs/capturas/09-menu.jpg)

### Omnitrix interactivo
![Omnitrix](docs/capturas/02-omnitrix.jpg)

### Base de datos alienígena
![Alienígenas](docs/capturas/03-alienigenas.jpg)

### Personajes
![Personajes](docs/capturas/04-personajes.jpg)

### Series y temporadas
![Series](docs/capturas/05-series.jpg)

### Películas y especiales
![Películas](docs/capturas/06-peliculas.jpg)

### Videojuegos
![Videojuegos](docs/capturas/07-videojuegos.jpg)

### Cronología
![Cronología](docs/capturas/08-cronologia.jpg)

---

## 🗂️ Estructura

```
Ben10/
├── index.html          # Estructura de la página
├── css/estilo.css      # Estilos, animaciones y diseño responsive
├── js/
│   ├── datos.js        # Datos: alienígenas, series, películas, juegos, cronología
│   └── app.js          # Lógica: selector, buscador, filtros, modales, menú, intro
├── img/                # Imágenes de fichas, carteles, relojes y fondos
├── video/intro.mp4     # Vídeo de la pantalla de carga
└── docs/capturas/      # Capturas usadas en este README
```

## 🚀 Cómo usarlo

```bash
git clone https://github.com/IvanRequenaPuig/Ben10.git
cd Ben10
```

Abre `index.html` en el navegador. También puedes servirlo en local:

```bash
python3 -m http.server 8000   # y visita http://localhost:8000
```

## ➕ Cómo añadir contenido

- **Un alienígena nuevo:** añade una línea a `ALIENS` en `js/datos.js` y guarda `img/<id>.jpg` (ficha) e `img/reloj/<id>.jpg` (reloj del selector).
- **Una película, serie o juego:** edita `DATOS` o `SERIES` en `js/datos.js` y guarda su imagen como `img/<id>.jpg`.
- **Una imagen que falte** se sustituye automáticamente por un icono.

## 🧰 Tecnologías

HTML5 · CSS3 (grid, flexbox, `clip-path`, animaciones, `:has()`) · JavaScript (ES6) · Fuentes Chakra Petch y Exo 2 (Google Fonts).

## ⚠️ Aviso legal y créditos

Proyecto personal de aprendizaje y portfolio, **no oficial y sin ánimo de lucro**. Ben 10, sus personajes, imágenes, carátulas y vídeos pertenecen a sus respectivos propietarios (Cartoon Network / Warner Bros. Discovery y otros titulares). Los vídeos del Omnitrix y la intro proceden de contenido de terceros; crédito de la animación del Omnitrix: **@verob_sky** (TikTok). Los datos de las fichas están escritos a mano y pueden contener errores.

---

<div align="center">Hecho con 💚 por <a href="https://github.com/IvanRequenaPuig">Iván Requena Puig</a></div>
