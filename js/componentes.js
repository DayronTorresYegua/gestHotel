import { tareas } from './datos.js';
import {
    anadirFlecha,
    crearCampo,
    crearFormularioCreacionHotel,
    crearFormularioInicioSesion,
    crearFormularioRegistro,
    mostrarHotel,
    mostrarTareas
} from './ui.js';

anadirFlecha(document.getElementById('catalogo-acceso-hotel'));

const campos = [
    { tipo: 'text', id: 'catalogo-usuario', etiqueta: 'Usuario', ejemplo: 'Introduzca su usuario', icono: 'usuario' },
    { tipo: 'email', id: 'catalogo-correo', etiqueta: 'Correo', ejemplo: 'Introduzca su correo', icono: 'correo' },
    { tipo: 'password', id: 'catalogo-contrasena', etiqueta: 'Contraseña', ejemplo: 'Introduzca su contraseña', icono: 'contrasena' }
];
document.getElementById('catalogo-campos').append(...campos.map(crearCampo));

crearFormularioRegistro({ nivelTitulo: 4, rutaPaginas: 'pages/', enCatalogo: true });
crearFormularioInicioSesion({ nivelTitulo: 4, rutaPaginas: 'pages/', prefijoCampos: 'catalogo-login-', enCatalogo: true });
crearFormularioCreacionHotel({ nivelTitulo: 4, prefijoCampos: 'catalogo-hotel-', enCatalogo: true });

const plantillaHotel = document.getElementById('catalogo-plantilla-hotel');
const tarjetasHotel = document.getElementById('catalogo-tarjetas-hotel');
for (const ejemplo of tarjetasHotel.querySelectorAll('[data-rol]')) {
    const tarjeta = plantillaHotel.content.firstElementChild.cloneNode(true);
    mostrarHotel(ejemplo.dataset.rol, ejemplo.hasAttribute('data-con-hotel'), tarjeta);
    ejemplo.append(tarjeta);
}

mostrarTareas(tareas.filter(tarea => !tarea.completada).slice(0, 1), { nivelTitulo: 3, enCatalogo: true });
