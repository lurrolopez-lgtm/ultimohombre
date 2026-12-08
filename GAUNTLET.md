# Revisión Gauntlet · Último Hombre

## Encargo y listón

Rehacer la V3 para acercar la estructura y la dirección artística a la referencia de La M.O.D.A., priorizando el nuevo videoclip Caminos y los próximos conciertos. Blanco, negro y grises neutros; sin fotografías decorativas, fuego ni frases geográficas de portada. Motivos originales de calavera y mariposa separados.

El usuario confirmó que el vídeo de Caminos aún no está disponible. El estado correcto de esta entrega es un estreno anunciado como Próximamente, sin reproducción falsa ni otro tema sustituto.

## Revisión inicial (anterior a los ajustes editoriales)

La evidencia de las dos rondas siguientes describe el rediseño inicial. Los cambios posteriores y su comprobación están registrados al final.

## Método

Dos rondas de revisión con un árbitro independiente que no participó en la implementación. Construcción, pruebas, crítica y corrección. La guía Gauntlet se consultó como método; no se publica el PDF completo.

### Ronda 1 · Rechazo de la V3 anterior

| Rechazo | Corrección aplicada |
| --- | --- |
| La portada reproducía Alcanza el cielo como pieza principal. | Caminos ocupa exclusivamente la portada; sus controles permanecen ocultos hasta disponer de su enlace oficial. Los acústicos están en Otros vídeos. |
| Hero en dos columnas, con logo y foto compitiendo. | Composición única, centrada; pieza principal de proporción 16:9 y hasta 1122 px de ancho en escritorio. |
| Faltaban Caminos, folk-rock nihilista y Sonido directo. | Están los cinco textos pedidos. Caminos tiene el mayor tamaño tipográfico. |
| Paleta crema y óxido. | CSS estrictamente blanco, negro y grises; iconos y SVG negros, reproductor Spotify desaturado. |
| Fotografías decorativas en portada y biografía. | Retiradas de toda la página; los motivos decorativos son SVG originales. |
| Protagonismo de frases geográficas no deseadas. | Retiradas de portada, cabecera y metadatos. Los lugares se conservan solo como información factual de conciertos o programas. |

También se detectó que el título podía desbordarse usando la tipografía alternativa en un móvil de 320 px. Se corrigió su escala: ancho medido aproximado 272,6 px para 280 px disponibles; a 390 px, 331,3 px para 350 px disponibles. Esto es una comprobación tipográfica, no una captura de navegador.

### Ronda 2 · Revisión de la implementación corregida

El árbitro comprobó en los archivos el cierre de los seis rechazos y no encontró un bloqueo funcional verificable para el estado de estreno pendiente. Solicitó añadir este registro documental antes de publicar; se ha incorporado.

Evidencia automatizada:

- 6 pruebas de contratos aprobadas con DOM simulado: estreno pendiente, rechazo de identificadores inválidos, activación futura de Caminos, acústicos independientes, menú y alternativa desde archivo local.
- Sintaxis de app.js y site-data.js válida.
- Referencias a archivos y anclas locales comprobadas.
- Orden de secciones: Inicio, Conciertos, Otros vídeos, Música, La banda y Contrataciones.
- Cero imágenes fotográficas en el documento; todos los img de la página son SVG.
- Colores CSS comprobados como neutros; los dos SVG contienen trazados y no imágenes rasterizadas.
- Enlaces de Instagram, Spotify, YouTube y Push.fm y datos de contratación conservados.
- Fecha publicada de concierto: 11 de diciembre de 2026, Sala El Tejar, facilitada por el usuario. Sin horario, precio o enlace de entradas inventado.

Pruebas reproducibles: `node --test tests/contracts.test.cjs`.

## Límites y pendientes explícitos

- La referencia se pudo leer mediante extracción de contenido. No se pudo capturar ni recorrer visualmente: la herramienta de navegador devolvió que su conexión nativa no estaba disponible.
- El árbitro **no certifica** semejanza visual real con la referencia, ajuste renderizado en dispositivos o reproducción en los servicios externos. Las pruebas con DOM simulado no sustituyen esa comprobación.
- No se ha suministrado aún el vídeo Caminos. Para activarlo, introducir su ID oficial en site-data.js. Hasta entonces se conserva el estado Próximamente aprobado por el usuario.
- El EP Condenada Travesía continúa en preparación; no se inventan canciones publicadas ni fecha de estreno.
- El dossier original no se publica. Su información solicitada está incorporada en la web.

La entrega cierra los fallos de contenido e implementación observables, con la validación visual real expresamente pendiente.


## Revisión editorial del 2 de diciembre de 2026

Se aplicó el nuevo encargo del usuario: Música antes de Otros vídeos; un único lanzamiento publicado, Todo Arde, enlazado a su fanlink; texto completo del dossier; fotografía del dossier limitada a 260 px (240 px en móvil); logo del grupo y botón de DM en Contrataciones. Los datos de teléfono y correo permanecen como estaban, pendientes de la elección solicitada.

El orden actual es Inicio, Conciertos, Música, Otros vídeos, Biografía y Contrataciones. La ausencia de fotografías y el orden documentados en la revisión inicial ya no describen esta entrega. Hay una sola fotografía, dentro de Biografía. No hay reproductor Spotify ni anuncio de EP dentro de Música; la mención al EP se conserva únicamente en el texto íntegro del dossier. No hay tienda.

Comprobaciones: orden del documento y navegación; contenido del dossier frente al PDF; lanzamiento y fanlink; tres enlaces sociales de cabecera; recursos nuevos; conservación de portada y conciertos; sintaxis de JavaScript. No se repitieron las pruebas del reproductor porque su código no cambió. La vista previa nativa del navegador no estuvo disponible, por lo que estos ajustes no cuentan con una nueva verificación visual renderizada.

## Cambio de tema y cierre de contacto, 2 de diciembre de 2026

El usuario concretó que se retirasen correo, teléfono y solicitud de dossier. Se eliminó esa columna del HTML y Contrataciones ocupa todo el ancho, con el logo, el DM y el enlace alternativo al perfil de Instagram. Esta instrucción resuelve el pendiente registrado en la revisión editorial anterior.

Se añadió al menú un botón Ver en negro / Ver en blanco que actualiza el tema completo y recuerda la elección, tolerando navegadores con almacenamiento bloqueado. Fondo negro puro, textos blancos, motivos SVG invertidos e iconos adaptados al tema. Caminos conserva su cuadro. Música vuelve a ofrecer el reproductor negro de Spotify para Todo Arde, conservando su fanlink; ya no se aplica el diseño sin reproductor de la revisión anterior.

9 pruebas de contratos aprobadas con DOM simulado: las 6 anteriores, cambio de tema en ambos sentidos, restauración de la preferencia y continuidad de menú y vídeo con almacenamiento bloqueado. Sintaxis JS y comprobaciones de contenido correctas. El acceso nativo al navegador seguía sin estar disponible; no se atribuye a estas pruebas una validación visual renderizada ni una comprobación de reproducción externa de Spotify.
