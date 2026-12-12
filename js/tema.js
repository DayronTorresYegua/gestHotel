const botonesTema = document.querySelectorAll('.theme-toggle');
const raiz = document.documentElement;
const claveTema = 'tema';

function aplicarTema(tema) {
    raiz.dataset.theme = tema;
    for (const boton of botonesTema) {
        boton.setAttribute('aria-pressed', String(tema === 'dark'));
    }
}

let temaGuardado;
try {
    temaGuardado = localStorage.getItem(claveTema);
} catch {
    // Si el almacenamiento está bloqueado, se usa el tema claro al cargar.
}

aplicarTema(temaGuardado === 'dark' ? 'dark' : 'light');

function alternarTema() {
    const tema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
    aplicarTema(tema);

    try {
        localStorage.setItem(claveTema, tema);
    } catch {
        // El cambio sigue aplicado en la página actual.
    }
}

for (const boton of botonesTema) {
    boton.addEventListener('click', alternarTema);
}
