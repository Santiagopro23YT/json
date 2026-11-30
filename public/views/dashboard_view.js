import { NOMBRE_SISTEMA } from '../config/aplicacion.js';
import { solicitar } from '../services/json_server.js';
import { elemento, icono } from '../utils/dom.js';

const registros = n => `${n} ${n === 1 ? 'registro' : 'registros'}`;

export function mostrarDashboard(contenido, secciones, signal) {
    const portada = elemento('section', 'welcome');
    portada.append(
        elemento('h1', '', NOMBRE_SISTEMA),
        elemento('p', 'description', 'Bienvenido. Selecciona un módulo para consultar y gestionar la información académica.'),
    );

    const modulos = elemento('section');
    const titulo = elemento('h2', '', 'Módulos del sistema');
    titulo.id = 'titulo-modulos';
    modulos.setAttribute('aria-labelledby', titulo.id);
    const tarjetas = elemento('div', 'dashboard-grid');
    for (const seccion of secciones) {
        const tarjeta = elemento('a', 'module-card');
        tarjeta.href = `#${seccion.id}`;
        const imagen = elemento('span', 'card-icon');
        imagen.append(icono(seccion.icono, 24));
        const texto = elemento('span');
        const conteo = elemento('span', 'card-count');
        conteo.hidden = true;
        texto.append(
            elemento('span', 'card-title', seccion.nombre),
            elemento('span', 'card-description', seccion.descripcion),
            conteo,
        );
        tarjeta.append(imagen, texto);
        tarjetas.append(tarjeta);
        mostrarConteo(seccion.id, conteo, signal);
    }
    modulos.append(titulo, tarjetas);
    contenido.replaceChildren(portada, modulos);
}

// Si el servicio no responde, la tarjeta se muestra sin el contador.
async function mostrarConteo(coleccion, nodo, signal) {
    try {
        const lista = await solicitar(`/${coleccion}`);
        if (signal?.aborted) return;
        nodo.textContent = registros(lista.length);
        nodo.hidden = false;
    } catch {
        nodo.hidden = true;
    }
}
