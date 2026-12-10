import { tareas } from './datos.js';
import { crearFormularioRegistro, mostrarTareas } from './ui.js';

crearFormularioRegistro({ nivelTitulo: 3, rutaPaginas: 'pages/' });
mostrarTareas(tareas.filter(tarea => !tarea.completada).slice(0, 1), { nivelTitulo: 3 });
