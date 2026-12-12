# Órbita 3: maquetación de GestHotel

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | [Aplicacion](https://dayrontorresyegua.github.io/gestHotel/index.html) |
| Página de componentes | [Componentes](https://dayrontorresyegua.github.io/gestHotel/componentes.html) |
| Archivo de Figma (versión "Entrega Órbita 2") | [Enlace a figma](https://www.figma.com/design/fXkjqkbQOoF6tKuPvWUBe0/Proyecto-interfaz-web?node-id=731-291&p=f&t=gT5mt2DqhnYH4RIZ-0) |

## Decisiones

**Sass.** Qué usas además de los parciales, o por qué no lo has necesitado.

Las siete páginas cargan el mismo archivo, **css/main.css**. En Sass he separado los tokens, el reset, los estilos de etiquetas, la maquetación y los componentes siguiendo la estructura de ITCSS. Desde **main.scss** cargo los parciales con **@use**.

Guardé los colores y las medidas en mapas de Sass. Con **@each** y **map.get()** saco de esos mapas las variables que luego uso en el CSS. También hice una función **rem()** para pasar las medidas de Figma de píxeles a rem. Por ejemplo, **rem(24px)** da **1.5rem**.

**Del sistema al código.** Qué token te faltaba o te sobraba, y qué cambiaste también en Figma.

En Figma tenía los colores separados en primitivos, como los distintos azules, y semánticos, como el color principal o el de los bordes. He seguido esa organización en Sass. Para la tipografía uso Plus Jakarta Sans y separo los interlineados según el uso. Por ejemplo, un título de 24 px con interlineado de 32 px pasa a tener un interlineado sin unidad de 32 dividido entre 24. Así se mantiene la proporción si cambia el tamaño de letra.

Hice una compilación de prueba cambiando el color principal en claro y oscuro. Comprobé que los botones principales, los enlaces de formulario y los bordes de foco que usan **--primary-color** comparten la misma variable. Después comprobé que el CSS de la entrega sigue usando los colores originales.

**Componentes.** Cuáles tienes, con sus variantes y estados.

- **Cabecera.** En registro e inicio de sesión dejo el logo y el selector de tema. En el inicio, el menú se recoge cuando hay menos espacio. Se puede cerrar con Escape y el foco vuelve al botón que lo abrió.
- **Botones y campos.** Los ejemplos incluyen el botón de acceso a todo el ancho, los campos de texto, correo y contraseña con icono, y sus estados de foco. El botón principal también cambia de color al pasar el ratón.
- **Formularios.** Registro, inicio de sesión y creación de hotel usan la misma plantilla. Cada uno tiene sus propios campos y los dos primeros llevan un enlace al otro formulario. El de creación de hotel pide nombre, código y correo.
- **Tarjeta de hotel.** En el inicio y en el catálogo uso la misma lógica para las cuatro variantes de empleado y jefe, con o sin hotel.
- **Tarjeta de tarea.** El catálogo muestra un ejemplo pendiente con el botón «Marcar como completada». El código también admite el estado completado.
- **Selector de tema.** La luna aparece en claro y el sol en oscuro. Con el selector del catálogo puedo ver los mismos ejemplos en los dos temas.

**Diseño adaptable.** Dónde están tus breakpoints y por qué, y qué componente usa la container query.

Usé CSS Grid para colocar la cabecera y centrar el contenido en el espacio restante. En el panel del jefe, los botones se reparten en una cuadrícula. En el listado de tareas usé Flexbox con **flex-wrap** para que las tarjetas pasen a la siguiente fila cuando haga falta. Si la última fila queda incompleta, empieza desde la izquierda.

Estos son los puntos de corte que uso para adaptar el contenido. Las medidas en píxeles son para un tamaño de letra base de 16 px.

| Ancho | Qué cambia |
|---|---|
| **40 rem (640 px)** | El listado de tareas pasa de una a dos columnas. En pantallas pequeñas reduzco el espacio interior de los formularios. |
| **48 rem (768 px)** | El panel del jefe pasa de dos a tres botones por fila. A este ancho también ajusto la tarjeta de hotel y los títulos del inicio para móvil. |
| **64 rem (1024 px)** | El listado pasa a tres tareas por fila y dejo más espacio entre las acciones del jefe. |
| **72 rem (1152 px)** | A este ancho o por debajo, los enlaces y los controles de prueba del inicio se agrupan en el menú de hamburguesa. |

En **_tarea.scss**, cada tarjeta es un contenedor. Si mide **20 rem o menos**, la consulta **@container** baja el título de 24 a 20 px y hace que el botón ocupe todo el ancho disponible. Esto me sirve porque el listado puede tener tres tarjetas en la misma fila, mientras que el catálogo tiene un solo ejemplo con más espacio.

**Modo oscuro.** Qué colores ajustaste al comprobar las pantallas en oscuro.

Para distinguir mejor los bordes de las tarjetas en modo oscuro, cambié su color de **#092ED7** a **#CCDEFF** sobre el fondo **#10264F**. Los botones primarios en oscuro usan el azul claro de fondo y el marino para el texto. El selector cambia **data-theme**, las variables aplican **light-dark()** y guardo la elección en **localStorage** para mantenerla al cambiar de página o recargar.

Las siete páginas de GestHotel han pasado la validación HTML con el validador del W3C. Para preparar la validación, obtuve el HTML con el contenido que añade JavaScript, como los formularios, las tarjetas de tareas y las acciones del panel de gestión.

## Uso de IA y pendientes

Cómo has usado la IA (el detalle, en el `CHANGELOG.md`) y qué ha quedado sin terminar.

Usé IA para pasar los tokens de Figma a texto, unificar el idioma de la guía de estilos y preparar el HTML resultante de cada página para validarlo. Dejé el detalle en **CHANGELOG.md**.
