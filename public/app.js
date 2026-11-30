import { NOMBRE_SISTEMA } from './config/aplicacion.js';
import { modulos } from './config/modulos.js';
import { mostrarDashboard } from './views/dashboard_view.js';
import { NavegacionView } from './views/navegacion_view.js';
import { crearPresentacion } from './views/presentacion.js';
import { TemaView } from './views/tema_view.js';

const contenido = document.querySelector('#contenido');
const entidades = Object.fromEntries(modulos.map(({ id, reglas }) => [id, reglas]));
const vistas = Object.fromEntries(modulos.map(({ id, vista }) => [id, vista]));
const presentacion = crearPresentacion(vistas);

const seccionesModulo = modulos.map(({ id, vista, montar }) => ({
    id,
    nombre: vista.nombre,
    icono: vista.icono,
    descripcion: vista.descripcion,
    renderizar: signal => montar(contenido, signal, entidades, presentacion),
}));
const inicio = {
    id: 'inicio',
    nombre: 'Inicio',
    icono: 'house',
    renderizar: signal => mostrarDashboard(contenido, seccionesModulo, signal),
};
const secciones = [inicio, ...seccionesModulo];
const navegacion = new NavegacionView(document, contenido, secciones);
new TemaView(document);

const MENSAJE_SIN_GUARDAR = 'Tienes cambios sin guardar. ¿Quieres salir de todos modos?';

let seccionActiva;
let controlador;
let ciclo;

function navegar() {
    const destino = location.hash.slice(1) || inicio.id;
    const seccion = secciones.find(({ id }) => id === destino) ?? inicio;
    if (seccionActiva === seccion) return;

    // Si hay un formulario con cambios, se pide confirmación y se restaura la dirección si el usuario se queda.
    if (controlador?.haySinGuardar && !confirm(MENSAJE_SIN_GUARDAR)) {
        history.replaceState(null, '', `#${seccionActiva.id}`);
        return;
    }

    const huboSeccion = Boolean(seccionActiva);
    ciclo?.abort();
    ciclo = new AbortController();
    seccionActiva = seccion;
    document.title = `${seccion.nombre} | ${NOMBRE_SISTEMA}`;
    navegacion.activar(seccion);
    controlador = seccion.renderizar(ciclo.signal);
    if (huboSeccion) contenido.focus();
}

window.addEventListener('hashchange', navegar);
window.addEventListener('beforeunload', evento => {
    if (controlador?.haySinGuardar) evento.preventDefault();
});
navegar();
