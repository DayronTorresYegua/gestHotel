# Cambios de GestHotel · Órbita 3

## Cabecera y navegación

En Figma dejé un círculo gris para marcar el sitio del logo. En la web puse un icono de hotel que sirve para volver al inicio. En registro e inicio de sesión mantuve la cabecera sencilla, con el logo y el selector de tema.

En el inicio añadí accesos al registro, al inicio de sesión, a la creación de hotel, al panel de gestión, a las tareas y al catálogo. Así se pueden abrir las pantallas de la entrega desde un mismo sitio. Cuando hay menos espacio, las opciones se agrupan en un menú de hamburguesa que se abre sin desplazar el contenido.

## Pantalla de inicio

En Figma dibujé cuatro vistas de inicio según el rol y si había un hotel. En la web las reuní en **index.html**. Para probarlas se puede cambiar el rol y marcar o desmarcar Con hotel. La tarjeta cambia el mensaje y muestra la acción que corresponde, como acceder a las tareas, gestionar un hotel o crearlo. Si el empleado no tiene un hotel asignado, solo aparece el aviso.

## Formularios y paneles

Reutilicé la tarjeta de formulario para el registro, el inicio de sesión y la creación de hotel. En este último cambié las etiquetas a Nombre del hotel y Código del hotel para que quede más claro qué hay que escribir. El tercer campo es Correo, como en Figma.

Centré los formularios y los paneles y mantuve los títulos Mis hoteles, Tareas y Acciones alineados a la izquierda. En móvil ajusté los márgenes de los formularios y dejé dos columnas de acciones en el panel del jefe, como en el mockup. En escritorio el panel usa tres columnas.

## De Mis tareas a Tareas

Cambié el título porque la idea es que todos los empleados puedan ver las tareas del día. El listado se adapta a una, dos o tres columnas según el ancho. Si queda una tarjeta suelta en la última fila, se alinea a la izquierda. También hice que el título y el botón se adapten al ancho de la propia tarjeta en los espacios más estrechos.

## Catálogo y detalles de estilo

En el catálogo dejé el ejemplo de botón a todo el ancho, los campos con icono, los tres formularios, las cuatro variantes de la tarjeta de hotel y una tarea pendiente. Reduje el tamaño del título del catálogo en pantallas pequeñas para que tenga espacio.

Aclaré los bordes de las tarjetas en modo oscuro y mantuve visible el foco al navegar con el tabulador. También simplifiqué los selectores de Sass. Por ejemplo, el espacio para el icono del campo se aplica directamente con **form-field__input--con-icono**.
