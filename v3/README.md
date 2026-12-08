# V3 · Portada principal anterior

Conservada antes de convertir la V4 en la página principal.

URL: https://lurrolopez-lgtm.github.io/ultimohombre/v3/

# Último Hombre · V3, revisión Gauntlet

Sitio estático para GitHub Pages. Publicación desde `main`, carpeta raíz. Sin compilación ni servicios de pago.

## Encargo

Referencia: https://www.lamaravillosaorquestadelalcohol.com/

Portada centrada y monocroma dedicada únicamente a **Caminos**, con los textos Último Hombre, folk-rock nihilista, Nuevo videoclip y Sonido directo. Sin fuego, fotografías decorativas ni frases geográficas. Calaveras sin mariposa y mariposas aisladas en una composición estática alrededor de la pieza principal. Conciertos inmediatamente después y fechas próximas por delante de las demás secciones.

Debajo: Otros vídeos, Música, La banda y Contrataciones. Se mantienen los enlaces oficiales a Instagram, Spotify, YouTube y https://push.fm/fl/YcPEaXUf.

## Caminos, estado de estreno

El usuario confirmó que el videoclip todavía no está disponible. Por eso la portada anuncia **Próximamente** y el botón de reproducción permanece oculto, sin ocupar el foco de teclado. No se reproduce Alcanza el cielo como sustituto.

Cuando exista el enlace oficial, poner exclusivamente su identificador de YouTube en `site-data.js`, campo `premiere.youtubeId`. La misma pieza se convierte en el reproductor principal. Mientras el valor sea `null`, no se genera un iframe de Caminos ni se inicia ninguna reproducción.

Los dos acústicos existentes solo aparecen en Otros vídeos, después de Conciertos, y abren su propio reproductor.

## Datos y fuentes

- Biografía, integrantes, prensa, primer single, próximo EP y contratación: dossier facilitado por la banda.
- Concierto del 11 de diciembre de 2026 en Sala El Tejar, Guadarrama: fecha facilitada por el usuario. No se inventan horarios, precios ni enlace de entradas.
- Calavera y mariposa: vectores originales ya preparados para el proyecto. Son dos motivos separados, no un logotipo combinado.
- Dossier íntegro y guía Gauntlet: documentos de trabajo; no se publican. La web incorpora los datos solicitados y ofrece pedir el dossier por correo.

## Archivos

- `index.html`: contenidos y orden de secciones.
- `styles.css`: blanco, negro y grises neutros; adaptación a móvil.
- `site-data.js`: futura activación del videoclip de Caminos.
- `app.js`: menú, reproducción y cierre del diálogo.
- `assets/`: motivos SVG, favicon e imagen para compartir.

La revisión y sus límites se documentan en `GAUNTLET.md`. No se da por comprobada la semejanza visual si la infraestructura no permite abrir o capturar la referencia y el sitio.
