# ALMARE · Private Estates

Web inmobiliaria de lujo para Marbella y la Costa del Sol, desarrollada con HTML, CSS y JavaScript. Incluye ocho propiedades, fotografías, fuentes locales y recorridos de navegación completos.

Repositorio: https://github.com/BDdeveloper9721/almare

Sitio publicado: https://almare-private-estates.snappybrass16.chatgpt.site (acceso privado).

## Abrir en tu ordenador

1. Clona este repositorio con `git clone https://github.com/BDdeveloper9721/almare.git` o descarga y descomprime el ZIP.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Con la extensión **Live Server**, pulsa con el botón derecho sobre `index.html` y selecciona **Open with Live Server**.

Si tienes Python, puedes abrir una terminal dentro de esta carpeta y ejecutar:

```sh
python -m http.server 8000
```

En Windows también puedes usar:

```sh
py -m http.server 8000
```

Después abre `http://localhost:8000` en tu navegador.

**Utiliza un servidor local.** Abrir el HTML con doble clic mediante `file://` puede impedir que el navegador lea los datos JSON de las galerías. No se necesita un proceso de compilación ni instalar dependencias de JavaScript.

## Organización de carpetas

| Ruta | Contenido |
| --- | --- |
| `index.html` | Documento de entrada, metadatos y elementos base de la interfaz. |
| `css/styles.css` | Identidad visual, diseño responsive, componentes y accesibilidad. |
| `js/app.js` | Contenido de las páginas, fichas, navegación, filtros, favoritos, visor y formularios. |
| `assets/images/` | Fotografías del inicio, destinos y galerías. |
| `assets/fonts/` | Cormorant Garamond, Manrope y sus declaraciones CSS; se sirven localmente. |
| `assets/data/galleries.json` | Relación entre cada propiedad y sus fotografías. |
| `assets/icons/monogram.svg` | Monograma de ALMARE utilizado como favicon. |
| `docs/ORIGEN-Y-RECURSOS.md` | Referencia de versión y procedencia de los recursos. |
| `docs/ARCHIVOS-SHA256.json` | Inventario y huellas de los archivos entregados. |

## Qué puedes editar

- **Colores y tipografía:** variables `:root` de `css/styles.css`.
- **Propiedades y sus textos:** array `properties` de `js/app.js`.
- **Textos de inicio, destinos y experiencia:** funciones `home`, `destinationsPage`, `experiencePage` y sus bloques auxiliares, dentro del mismo JavaScript.
- **Fotografías:** sustituye las imágenes conservando el nombre o cambia las referencias en JavaScript y en el JSON de las galerías.
- **Formulario:** funciones `contactPage`, `formHTML`, `bindForm` y `review`.
- **Navegación:** funciones `header`, `footer` y `render`.

El catálogo de propiedades se define en JavaScript; el JSON se utiliza para las fotografías de las galerías.

## Páginas y rutas

La navegación funciona con rutas hash, compatibles con un alojamiento estático sin reglas especiales de reescritura:

| Ruta | Página |
| --- | --- |
| `#/` | Inicio |
| `#/coleccion` | Catálogo completo |
| `#/coleccion?modalidad=compra` | Colección de compra |
| `#/coleccion?modalidad=estancia` | Estancias |
| `#/propiedad/brisa` | Ejemplo de ficha individual |
| `#/destinos` | Destinos |
| `#/experiencia` | La experiencia ALMARE |
| `#/favoritos` | Propiedades guardadas |
| `#/contacto` | Preparación de consulta |
| `#/privacidad` | Explicación del funcionamiento de datos y consultas |

## Funciones incluidas

- Ocho fichas con características, descripciones, galerías ampliables y propiedades relacionadas.
- Filtros combinables por modalidad, zona, dormitorios y características; limpieza y estado sin resultados.
- Favoritos mediante almacenamiento local, conservados en el mismo navegador.
- Preferencias de llegada, salida y huéspedes, con validación de fechas.
- Formulario contextual, revisión y copia de la consulta.
- Menú móvil, navegación por teclado y preferencia de movimiento reducido.
- Imágenes, fuentes y datos incluidos en el paquete.
- Ausencia de precios en la interfaz.

## Publicar en otro alojamiento

Sube **el contenido de esta carpeta**, conservando su estructura, a la carpeta pública del alojamiento (por ejemplo, `public_html`). El archivo `index.html` debe quedar en esa raíz pública. Es una web estática de HTML, CSS y JavaScript: no utiliza WordPress, PHP ni una base de datos.

El control de acceso privado de la versión alojada en Sites pertenece a esa plataforma y no forma parte de este código. El alojamiento que utilices aplicará su propia configuración de acceso.

## Alcance actual de los formularios

El formulario prepara, muestra y permite copiar el texto de una consulta. **No envía correos ni mensajes**, no confirma disponibilidad, no reserva estancias ni bloquea calendarios. No incluye pagos, credenciales, teléfonos ni un enlace de WhatsApp inventado. Para envío real sería necesario conectar un servicio adicional.

Las fotografías son referencias de arquitectura y estilo de vida. No acreditan una propiedad verificada ni un encargo de comercialización.

## Control de versiones

La rama principal es `main`. Tras realizar cambios, revísalos y súbelos con Git. Este repositorio conserva el código, pero no tiene configurado un despliegue automático hacia Sites: los cambios en GitHub no actualizan por sí solos la web publicada.
