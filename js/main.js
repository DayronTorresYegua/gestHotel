import * as ui from './ui.js';
import {tareas} from './datos.js'
document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.header__toggle');
    if (menu) {
        const desplegable = document.getElementById(menu.getAttribute('aria-controls'));
        const cambiarEstadoMenu = (abierto) => {
            menu.setAttribute('aria-expanded', String(abierto));
            desplegable.classList.toggle('header__dropdown--abierto', abierto);
        };

        menu.addEventListener('click', () => {
            const abierto = menu.getAttribute('aria-expanded') === 'true';
            cambiarEstadoMenu(!abierto);
        });

        const contenedorMenu = menu.closest('.header__menu');
        function cerrarSiFuera(event) {
            if (!contenedorMenu.contains(event.target)) {
                cambiarEstadoMenu(false);
            }
        }

        document.addEventListener('click', cerrarSiFuera);
        document.addEventListener('focusin', cerrarSiFuera);
        contenedorMenu.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
                cambiarEstadoMenu(false);
                menu.focus();
            }
        });
    }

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
