const trazadosIconos = {
    correo: 'M3 5h14v10H3z M3 6l7 5 7-5',
    usuario: 'M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M4 17a6 6 0 0 1 12 0z',
    contrasena: 'M3 10h10v7H3z M10 10l2-5a3 3 0 0 1 5 3l-1 2 M8 13v1',
    hotel: 'M4 17V3h12v14z M8 17v-4h4v4 M7 6h1m4 0h1M7 9h1m4 0h1',
    codigo: 'M4 8h13M3 12h13M8 4 6 16m8-12-2 12',
    flecha: 'M3 10h14m-5-5 5 5-5 5'
};

function crearIcono(nombre, clase) {
    const espacioSvg = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(espacioSvg, 'svg');
    svg.setAttribute('class', clase);
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const trazado = document.createElementNS(espacioSvg, 'path');
    trazado.setAttribute('d', trazadosIconos[nombre]);
    svg.append(trazado);
    return svg;
}

export function anadirFlecha(accion) {
    accion.append(crearIcono('flecha', 'button__icon'));
}

export function mostrarHotel(rol, conHotel, tarjeta = document.querySelector('.hotel-card')) {
    const titulo = tarjeta.querySelector('.hotel-card__title');
    const acciones = tarjeta.querySelector('.hotel-card__actions');
    const enlace = acciones.querySelector('a');
    acciones.hidden = rol === 'empleado' && !conHotel;

    if (rol === 'empleado') {
        titulo.textContent = conHotel ? 'Hotel asignado' : 'No hay hoteles asignados';
        enlace.textContent = 'Acceder';
        enlace.href = 'pages/tareasEmpleadoEscritorio.html';
    } else if (conHotel) {
        titulo.textContent = 'Hotel creado';
        enlace.textContent = 'Gestionar hotel';
        enlace.href = 'pages/panelGestionJefeEscritorio.html';
    } else {
        titulo.textContent = 'No hay hoteles creados';
        enlace.textContent = 'Crear hotel';
        enlace.href = 'pages/creacionHotelEscritorio.html';
    }

    anadirFlecha(enlace);
}

export function crearCampo({ tipo, id, etiqueta, ejemplo, autocomplete, icono }) {
    const label = document.createElement('label');
    label.className = 'form-field';
    label.htmlFor = id;
    label.textContent = etiqueta;

    const input = document.createElement('input');
    input.className = 'form-field__input';
    input.type = tipo;
    input.id = id;
    input.name = id;
    input.required = true;
    input.placeholder = ejemplo;
    if (autocomplete) {
        input.autocomplete = autocomplete;
    }

    if (icono) {
        input.classList.add('form-field__input--con-icono');
        const control = document.createElement('span');
        control.className = 'form-field__control';
        control.append(crearIcono(icono, 'form-field__icon'), input);
        label.append(control);
    } else {
        label.append(input);
    }

    return label;
}

function mostrarFormulario(selector, { id, titulo, descripcion, campos, accion, pie, nivelTitulo = 1, prefijoCampos = '', enCatalogo = false }) {
    const contenedor = document.querySelector(selector);
    const seccion = document.createElement('section');
    seccion.className = enCatalogo ? 'form-card form-card--catalogo' : 'form-card form-card--pagina';

    const encabezado = document.createElement('header');
    const tituloFormulario = document.createElement(`h${nivelTitulo}`);
    tituloFormulario.id = `${id}-titulo`;
    tituloFormulario.className = 'form-card__title';
    tituloFormulario.textContent = titulo;

    const introduccion = document.createElement('p');
    introduccion.id = `${id}-descripcion`;
    introduccion.className = 'form-card__description';
    introduccion.textContent = descripcion;
    encabezado.append(tituloFormulario, introduccion);

    const formulario = document.createElement('form');
    formulario.id = id;
    formulario.className = 'form-card__form';
    formulario.method = 'post';
    formulario.setAttribute('aria-labelledby', tituloFormulario.id);
    formulario.setAttribute('aria-describedby', introduccion.id);

    const boton = document.createElement('button');
    boton.type = 'submit';
    boton.className = 'button button--primary button--block form-card__submit';
    boton.textContent = accion;
    anadirFlecha(boton);
    formulario.append(...campos.map(campo => crearCampo({ ...campo, id: prefijoCampos + campo.id })), boton);

    formulario.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    seccion.append(encabezado, formulario);

    if (pie) {
        const pieFormulario = document.createElement('footer');
        pieFormulario.className = 'form-card__footer';

        const pregunta = document.createElement('p');
        pregunta.textContent = pie.pregunta;

        const enlace = document.createElement('a');
        enlace.className = 'form-card__link';
        enlace.href = pie.href;
        enlace.textContent = pie.accion;

        pieFormulario.append(pregunta, enlace);
        seccion.append(pieFormulario);
    }

    contenedor.replaceChildren(seccion);
}

export function crearFormularioRegistro({ nivelTitulo = 1, rutaPaginas = '', enCatalogo = false } = {}) {
    mostrarFormulario('#pagina-registro', {
        id: 'register-form',
        titulo: 'Registro de cuenta',
        nivelTitulo,
        enCatalogo,
        descripcion: 'Complete la información para registrarse.',
        campos: [
            { tipo: 'email', id: 'email', etiqueta: 'Correo', ejemplo: 'Introduzca su correo', autocomplete: 'email', icono: 'correo' },
            { tipo: 'text', id: 'nombre', etiqueta: 'Usuario', ejemplo: 'Introduzca su usuario', autocomplete: 'username', icono: 'usuario' },
            { tipo: 'password', id: 'password', etiqueta: 'Contraseña', ejemplo: 'Introduzca su contraseña', autocomplete: 'new-password', icono: 'contrasena' }
        ],
        accion: 'Registrarse',
        pie: {
            pregunta: '¿Ya tiene cuenta?',
            href: `${rutaPaginas}inicioSesionEscritorio.html`,
            accion: 'Iniciar sesión'
        }
    });
}

export function crearFormularioInicioSesion({ nivelTitulo = 1, rutaPaginas = '', prefijoCampos = '', enCatalogo = false } = {}) {
    mostrarFormulario('#pagina-inicio-sesion', {
        id: 'login-form',
        titulo: 'Inicio de sesión',
        nivelTitulo,
        prefijoCampos,
        enCatalogo,
        descripcion: 'Complete la información para iniciar sesión.',
        campos: [
            { tipo: 'text', id: 'nombre', etiqueta: 'Usuario', ejemplo: 'Introduzca su usuario', autocomplete: 'username', icono: 'usuario' },
            { tipo: 'password', id: 'password', etiqueta: 'Contraseña', ejemplo: 'Introduzca su contraseña', autocomplete: 'current-password', icono: 'contrasena' }
        ],
        accion: 'Iniciar sesión',
        pie: {
            pregunta: '¿No tiene cuenta?',
            href: `${rutaPaginas}registroEscritorio.html`,
            accion: 'Registrarse'
        }
    });
}

export function crearFormularioCreacionHotel({ nivelTitulo = 1, prefijoCampos = '', enCatalogo = false } = {}) {
    mostrarFormulario('#pagina-creacion-hotel', {
        id: 'hotel-form',
        titulo: 'Creación de hotel',
        nivelTitulo,
        prefijoCampos,
        enCatalogo,
        descripcion: 'Complete la información para crear el hotel.',
        campos: [
            { tipo: 'text', id: 'nombre', etiqueta: 'Nombre del hotel', ejemplo: 'Introduzca el nombre del hotel', autocomplete: 'organization', icono: 'hotel' },
            { tipo: 'text', id: 'codigo', etiqueta: 'Código del hotel', ejemplo: 'Introduzca el código del hotel', icono: 'codigo' },
            { tipo: 'email', id: 'email', etiqueta: 'Correo', ejemplo: 'Introduzca su correo', autocomplete: 'email', icono: 'correo' }
        ],
        accion: 'Crear hotel'
    });
}

export function mostrarTareas(tareas, { nivelTitulo = 2, enCatalogo = false } = {}) {
    const contenedor = document.getElementById('listaTareas');
    if (tareas.length === 0) {
        const mensaje = document.createElement('p');
        mensaje.textContent = 'No hay tareas.';
        contenedor.replaceChildren(mensaje);
        return;
    }

    const lista = document.createElement('ul');
    lista.className = enCatalogo ? 'tareas tareas--catalogo' : 'tareas tareas--panel';

    for (const tarea of tareas) {
        const elemento = document.createElement('li');
        elemento.className = enCatalogo ? 'tareas__item' : 'tareas__item tareas__item--panel';
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarea';

        const titulo = document.createElement(`h${nivelTitulo}`);
        titulo.id = `tarea-${tarea.id}-titulo`;
        titulo.className = 'tarea__titulo';
        titulo.textContent = tarea.titulo;

        const descripcion = document.createElement('p');
        descripcion.className = 'tarea__descripcion';
        descripcion.textContent = tarea.descripcion;

        tarjeta.append(titulo, descripcion);

        if (tarea.completada) {
            const estado = document.createElement('p');
            estado.className = 'tarea__estado';
            estado.textContent = 'Completada';
            tarjeta.append(estado);
        } else {
            const boton = document.createElement('button');
            boton.className = 'button button--primary tarea__boton';
            boton.type = 'button';
            boton.textContent = 'Marcar como completada';
            boton.setAttribute('aria-describedby', titulo.id);
            tarjeta.append(boton);
        }

        elemento.append(tarjeta);
        lista.append(elemento);
    }

    contenedor.replaceChildren(lista);
}

export function crearPanelGestionJefe({ nivelTitulo = 1 } = {}) {
    const contenedor = document.querySelector('#pagina-panel-gestion-jefe');

    const titulo = document.createElement(`h${nivelTitulo}`);
    titulo.className = 'panel-jefe__titulo';
    titulo.textContent = 'Acciones';

    const lista = document.createElement('ul');
    lista.className = 'panel-jefe__acciones';

    const acciones = [
        'Crear tarea',
        'Eliminar tarea',
        'Editar tarea',
        'Crear empleado',
        'Eliminar empleado',
        'Editar empleado'
    ];

    for (const texto of acciones) {
        const opcion = document.createElement('li');
        const boton = document.createElement('button');

        boton.type = 'button';
        boton.textContent = texto;
        boton.className = 'button button--primary button--block panel-jefe__boton';

        opcion.append(boton);
        lista.append(opcion);
    }

    contenedor.replaceChildren(titulo, lista);
}
