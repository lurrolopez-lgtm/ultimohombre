# Último Hombre · Página principal (V4)

Versión principal para móvil y escritorio, basada en la V4.

URL: https://ultimohombre.es/

Conserva el rediseño monocromo de Caminos, el estado Próximamente confirmado para el videoclip y Conciertos inmediatamente debajo. Todos los archivos y motivos SVG están incluidos en esta carpeta; no depende de los recursos de la portada principal.

La revisión del diseño se recoge en GAUNTLET.md. Las pruebas están en tests/contracts.test.cjs.


## Ajustes editoriales del 2 de diciembre de 2026

Orden actual: Inicio, Conciertos, Música, Otros vídeos, Biografía y Contrataciones.
Música muestra Todo Arde con su reproductor negro de Spotify y su fanlink de lanzamiento. Los perfiles de Instagram, Spotify y YouTube siguen en la cabecera.
Biografía incorpora los apartados completos del dossier (biografía, trabajos, prensa e integrantes), con su fotografía original a tamaño discreto.
Contrataciones incluye el logo original, acceso a DM de Instagram y enlace alternativo al perfil. Se han eliminado teléfono, correo y solicitud de dossier. Contrataciones ocupa toda la fila.
Sin tienda. Caminos conserva el estado Próximamente.

## Blanco y negro

El menú incluye Ver en negro / Ver en blanco. La elección se guarda en el navegador; si el almacenamiento está bloqueado, el cambio sigue funcionando durante la visita. El fondo, textos, bordes y motivos de la página cambian juntos. El cuadro de Caminos mantiene su apariencia y su estado Próximamente.

Validación: 9 pruebas de comportamiento (incluidas las 6 existentes) y comprobaciones de contenido. Ejecutar `node --test tests/contracts.test.cjs`.

## Versiones publicadas

- Principal (V4): https://ultimohombre.es/
- Principal anterior (V3): https://ultimohombre.es/v3/
- Copia V4: https://ultimohombre.es/v4/

## Dominio

Dominio de GitHub Pages: `ultimohombre.es`, declarado en `CNAME`. DNS administrado en Hostinger. El dominio raíz y www apuntan a GitHub Pages.
