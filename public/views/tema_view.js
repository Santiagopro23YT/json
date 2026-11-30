import { cambiarIcono } from '../utils/dom.js';

const CLAVE = 'tema';
const COLOR_BARRA = { claro: '#ffffff', oscuro: '#121614' };

function leerPreferencia() {
    try {
        const valor = localStorage.getItem(CLAVE);
        return valor === 'claro' || valor === 'oscuro' ? valor : null;
    } catch {
        return null;
    }
}

function guardarPreferencia(tema) {
    try {
        localStorage.setItem(CLAVE, tema);
    } catch {
        // Si no se puede guardar, el cambio se mantiene solo durante la visita.
    }
}

// Alterna entre el modo claro y el oscuro, y recuerda la elección del usuario.
export class TemaView {
    constructor(documento) {
        this.raiz = documento.documentElement;
        this.boton = documento.querySelector('#alternar-tema');
        this.icono = this.boton.querySelector('.icon');
        this.metaColor = documento.querySelector('meta[name="theme-color"]');
        this.sistema = matchMedia('(prefers-color-scheme: dark)');

        this.boton.addEventListener('click', () => {
            const tema = this.actual === 'oscuro' ? 'claro' : 'oscuro';
            guardarPreferencia(tema);
            this.aplicar(tema);
        });
        // Sin una elección guardada, el aplicativo sigue los cambios del sistema.
        this.sistema.addEventListener('change', evento => {
            if (!leerPreferencia()) this.aplicar(evento.matches ? 'oscuro' : 'claro');
        });
        this.aplicar(this.raiz.dataset.tema === 'oscuro' ? 'oscuro' : 'claro');
    }

    get actual() {
        return this.raiz.dataset.tema;
    }

    aplicar(tema) {
        this.raiz.dataset.tema = tema;
        const siguiente = tema === 'oscuro' ? 'claro' : 'oscuro';
        const texto = `Activar modo ${siguiente}`;
        this.boton.setAttribute('aria-label', texto);
        this.boton.title = texto;
        cambiarIcono(this.icono, tema === 'oscuro' ? 'sun.svg' : 'moon.svg');
        this.metaColor?.setAttribute('content', COLOR_BARRA[tema]);
    }
}
