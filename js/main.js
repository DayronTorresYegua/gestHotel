import * as ui from './ui.js';
import {tareas} from './datos.js'
document.addEventListener('DOMContentLoaded', () => {
    const rol = document.querySelector('#rol');
    const conHotel = document.querySelector('#conHotel');
    if (rol && conHotel) {
        const actualizarHotel = () => ui.mostrarHotel(rol.value, conHotel.checked);
        rol.addEventListener('change', actualizarHotel);
        conHotel.addEventListener('change', actualizarHotel);
        window.addEventListener('pageshow', actualizarHotel);
    }

    if (document.querySelector('#pagina-registro')) {
        ui.crearFormularioRegistro();
    }

    if (document.querySelector('#pagina-inicio-sesion')) {
        ui.crearFormularioInicioSesion();
    }

    if (document.querySelector('#pagina-creacion-hotel')) {
        ui.crearFormularioCreacionHotel();
    }

    if (document.querySelector('#listaTareas')) {
        ui.mostrarTareas(tareas.filter(tarea => !tarea.completada));
    }

    if (document.querySelector('#pagina-panel-gestion-jefe')) {
        ui.crearPanelGestionJefe();
    }
});
