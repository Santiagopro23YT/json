export function elemento(etiqueta, clase = '', texto) {
    const nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
}

// Crea un ícono decorativo que toma el color del texto mediante una máscara CSS.
export function icono(archivo, tamano = 20) {
    const nodo = elemento('span', 'icon');
    cambiarIcono(nodo, archivo);
    nodo.style.width = nodo.style.height = `${tamano}px`;
    nodo.setAttribute('aria-hidden', 'true');
    return nodo;
}

// La máscara se fija en el propio elemento para que la ruta se resuelva desde la página.
export function cambiarIcono(nodo, archivo) {
    const extension = archivo.includes('.') ? '' : '.png';
    const imagen = `url("./assets/icons/${archivo}${extension}")`;
    nodo.style.webkitMaskImage = imagen;
    nodo.style.maskImage = imagen;
}
