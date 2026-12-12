import { tareas } from './datos.js';
import { anadirFlecha, crearCampo, crearFormularioCreacionHotel, crearFormularioRegistro, mostrarTareas } from './ui.js';

anadirFlecha(document.getElementById('catalogo-acceso-hotel'));

document.getElementById('catalogo-campo-correo').append(crearCampo({
    tipo: 'email',
    id: 'catalogo-correo',
    etiqueta: 'Correo',
    ejemplo: 'Introduzca su correo',
    icono: 'correo'
}));

crearFormularioRegistro({ nivelTitulo: 4, rutaPaginas: 'pages/' });
crearFormularioCreacionHotel({ nivelTitulo: 4, prefijoCampos: 'catalogo-hotel-' });

mostrarTareas(tareas.filter(tarea => !tarea.completada).slice(0, 1), { nivelTitulo: 3 });
