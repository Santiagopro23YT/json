import { NOMBRE_SISTEMA } from '../config/aplicacion.js';
import { elemento, icono } from '../utils/dom.js';

function boton(accion, texto, archivo, estilo = '') {
    const control = elemento('button', `button ${estilo}`.trim());
    control.type = 'button';
    control.dataset.accion = accion;
    if (archivo) control.append(icono(archivo, 18));
    control.append(texto);
    return control;
}

// Botón compacto de las filas: solo muestra el ícono y conserva una etiqueta accesible.
function botonIcono(accion, etiqueta, archivo, estilo = '', titulo = etiqueta) {
    const control = elemento('button', `icon-action ${estilo}`.trim());
    control.type = 'button';
    control.dataset.accion = accion;
    control.setAttribute('aria-label', etiqueta);
    control.title = titulo;
    control.append(icono(archivo, 18));
    return control;
}

function normalizarBusqueda(texto) {
    return String(texto ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

const comparador = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });
const registros = n => `${n} ${n === 1 ? 'registro' : 'registros'}`;

export class CrudView {
    constructor(contenedor, modulo, referencias, presentacion) {
        this.modulo = modulo;
        this.referencias = referencias;
        this.presentacion = presentacion;
        this.contenedor = contenedor;
        this.ruta = document.querySelector('#seccion-actual');
        this.orden = { columna: null, ascendente: true };
        this.sucio = false;
    }

    conectar(controlador, signal) {
        this.contenedor.addEventListener('click', evento => {
            const control = evento.target.closest('button[data-accion]');
            if (control) controlador.actuar(control.dataset.accion, control.dataset.id);
        }, { signal });
        this.contenedor.addEventListener('submit', evento => {
            evento.preventDefault();
            controlador.guardar(Object.fromEntries(new FormData(evento.target)));
        }, { signal });
    }

    get haySinGuardar() {
        return this.sucio;
    }

    accionRegistrar() {
        return boton('nuevo', `Registrar ${this.modulo.singular}`, 'plus', 'button-primary');
    }

    estructura(titulo, descripcion, accion, enfocar = true) {
        const encabezado = elemento('div', 'section-header');
        const texto = elemento('div');
        const nombre = elemento('h1', '', titulo);
        nombre.tabIndex = -1;
        this.descripcion = elemento('p', 'description', descripcion);
        texto.append(nombre, this.descripcion);
        encabezado.append(texto);
        if (accion) encabezado.append(accion);

        this.aviso = elemento('div', 'notice');
        this.aviso.hidden = true;
        this.panel = elemento('div', 'panel');
        this.contenedor.replaceChildren(encabezado, this.aviso, this.panel);
        this.sucio = false;
        this.actualizarRuta(titulo);
        if (enfocar) nombre.focus();
    }

    // Muestra en la barra superior la ruta "Módulo › Pantalla" y actualiza el título de la pestaña.
    actualizarRuta(titulo) {
        const { nombre } = this.modulo;
        if (titulo === nombre) {
            this.ruta.textContent = nombre;
        } else {
            this.ruta.replaceChildren(elemento('span', 'ruta-actual', `${nombre} › `), titulo);
        }
        document.title = `${titulo} | ${NOMBRE_SISTEMA}`;
    }

    mensaje(texto, error = false) {
        this.aviso.hidden = !texto;
        this.aviso.classList.toggle('notice-error', error);
        this.aviso.setAttribute('role', error ? 'alert' : 'status');
        this.aviso.replaceChildren();
        if (texto) this.aviso.append(icono(error ? 'circle-alert' : 'circle-check', 20), elemento('span', '', texto));
    }

    estado(texto, reintento, error = false) {
        const caja = elemento('div', 'panel-message');
        const parrafo = elemento('p', '', texto);
        parrafo.setAttribute('role', error ? 'alert' : 'status');
        caja.append(parrafo);
        if (reintento) caja.append(boton(reintento, 'Reintentar'));
        this.panel.replaceChildren(caja);
    }

    vacio() {
        const { singular, articulo, icono: archivo, ayudaVacio } = this.modulo;
        const caja = elemento('div', 'empty-state');
        caja.append(
            icono(archivo, 32),
            elemento('h2', '', `Registra ${articulo === 'la' ? 'la primera' : 'el primer'} ${singular}`),
        );
        if (ayudaVacio) caja.append(elemento('p', '', ayudaVacio));
        caja.append(this.accionRegistrar());
        this.panel.replaceChildren(caja);
    }

    listado(lista, catalogos) {
        this.descripcion.textContent = `${this.modulo.descripcion} · ${registros(lista.length)}`;
        if (lista.length === 0) {
            this.vacio();
            return;
        }

        const { describir } = this.presentacion;
        this.filas = lista.map(registro => {
            const valores = this.modulo.columnas.map(([, obtener]) => String(obtener(registro, catalogos, describir) ?? ''));
            return {
                registro,
                valores,
                nombre: this.modulo.etiqueta(registro, catalogos, describir),
                busqueda: normalizarBusqueda(valores.join(' ')),
            };
        });

        const barra = elemento('div', 'toolbar');
        const busqueda = elemento('div', 'search');
        this.campoBusqueda = elemento('input');
        this.campoBusqueda.type = 'search';
        this.campoBusqueda.placeholder = `Buscar en ${this.modulo.nombre.toLowerCase()}`;
        this.campoBusqueda.setAttribute('aria-label', `Buscar en ${this.modulo.nombre.toLowerCase()}`);
        this.campoBusqueda.autocomplete = 'off';
        const limpiar = botonIcono('', 'Limpiar búsqueda', 'x');
        delete limpiar.dataset.accion;
        limpiar.hidden = true;
        busqueda.append(icono('search', 18), this.campoBusqueda, limpiar);
        barra.append(busqueda);

        this.campoBusqueda.addEventListener('input', () => {
            limpiar.hidden = !this.campoBusqueda.value;
            this.pintarFilas();
        });
        limpiar.addEventListener('click', () => {
            this.campoBusqueda.value = '';
            limpiar.hidden = true;
            this.pintarFilas();
            this.campoBusqueda.focus();
        });

        // Los roles explícitos conservan la semántica de tabla cuando en móvil se muestra como tarjetas.
        const tabla = elemento('table');
        tabla.setAttribute('role', 'table');
        tabla.setAttribute('aria-label', this.modulo.nombre);
        const cabecera = tabla.createTHead();
        cabecera.setAttribute('role', 'rowgroup');
        const encabezado = cabecera.insertRow();
        encabezado.setAttribute('role', 'row');
        this.encabezados = this.modulo.columnas.map(([titulo], indice) => {
            const columna = elemento('th');
            columna.scope = 'col';
            columna.setAttribute('role', 'columnheader');
            const ordenar = elemento('button', 'sort-button');
            ordenar.type = 'button';
            ordenar.append(titulo, elemento('span', 'sort-indicator'));
            ordenar.querySelector('.sort-indicator').setAttribute('aria-hidden', 'true');
            ordenar.addEventListener('click', () => this.ordenarPor(indice));
            columna.append(ordenar);
            encabezado.append(columna);
            return columna;
        });
        const acciones = elemento('th', '', 'Acciones');
        acciones.scope = 'col';
        acciones.setAttribute('role', 'columnheader');
        encabezado.append(acciones);
        this.cuerpo = tabla.createTBody();
        this.cuerpo.setAttribute('role', 'rowgroup');

        const desplazable = elemento('div', 'table-wrap');
        desplazable.append(tabla);
        this.panel.replaceChildren(barra, desplazable);
        this.pintarFilas();
    }

    ordenarPor(indice) {
        this.orden = this.orden.columna === indice
            ? { columna: indice, ascendente: !this.orden.ascendente }
            : { columna: indice, ascendente: true };
        this.pintarFilas();
    }

    pintarFilas() {
        const { columna, ascendente } = this.orden;
        this.encabezados.forEach((th, indice) => {
            const activa = indice === columna;
            th.setAttribute('aria-sort', activa ? (ascendente ? 'ascending' : 'descending') : 'none');
            th.querySelector('.sort-indicator').textContent = activa ? (ascendente ? '▲' : '▼') : '↕';
        });

        const consulta = normalizarBusqueda(this.campoBusqueda.value.trim());
        let visibles = consulta ? this.filas.filter(fila => fila.busqueda.includes(consulta)) : [...this.filas];
        if (columna !== null) {
            visibles.sort((a, b) => comparador.compare(a.valores[columna], b.valores[columna]) * (ascendente ? 1 : -1));
        }

        const total = this.filas.length;
        this.descripcion.textContent = consulta
            ? `${this.modulo.descripcion} · ${visibles.length} de ${registros(total)}`
            : `${this.modulo.descripcion} · ${registros(total)}`;

        const crearFila = celdas => {
            const fila = elemento('tr');
            fila.setAttribute('role', 'row');
            for (const celda of celdas) celda.setAttribute('role', 'cell');
            fila.append(...celdas);
            return fila;
        };

        if (visibles.length === 0) {
            const celda = elemento('td', 'no-results', `No hay resultados para «${this.campoBusqueda.value.trim()}».`);
            celda.colSpan = this.modulo.columnas.length + 1;
            this.cuerpo.replaceChildren(crearFila([celda]));
            return;
        }

        this.cuerpo.replaceChildren(...visibles.map(({ registro, valores, nombre }) => {
            const acciones = elemento('div', 'actions');
            for (const [accion, texto, archivo, estilo] of [
                ['consultar', 'Ver', 'eye'],
                ['editar', 'Editar', 'pencil'],
                ['confirmar', 'Eliminar', 'trash-2', 'icon-action-danger'],
            ]) {
                const { articulo, singular } = this.modulo;
                const control = botonIcono(accion, `${texto} ${articulo} ${singular} ${nombre}`, archivo, estilo, texto);
                control.dataset.id = String(registro.id);
                acciones.append(control);
            }
            const celdaAcciones = elemento('td');
            celdaAcciones.append(acciones);
            return crearFila([...valores.map(valor => elemento('td', '', valor)), celdaAcciones]);
        }));
    }

    formulario(datos, configuracion, errorCatalogo) {
        const formulario = elemento('form', 'panel-content');
        formulario.noValidate = true;
        const campos = elemento('div', 'fields');

        for (const campo of configuracion) {
            const { nombre, etiqueta, opciones, multilinea, opcional, numerico, sinOrtografia, deshabilitada, maxLongitud } = campo;
            const grupo = elemento('div', this.referencias[nombre] || multilinea ? 'field field-wide' : 'field');
            const label = elemento('label', '', etiqueta);
            label.htmlFor = nombre;
            if (opcional) label.append(' ', elemento('span', 'optional', '(opcional)'));
            const control = elemento(opciones ? 'select' : multilinea ? 'textarea' : 'input');
            control.id = nombre;
            control.name = nombre;
            control.required = !opcional;
            control.disabled = Boolean(deshabilitada);

            if (opciones) {
                control.add(new Option(campo.indicacion ?? 'Selecciona una opción', ''));
                for (const opcion of opciones) control.add(new Option(opcion.etiqueta, opcion.valor));
            } else if (multilinea) {
                control.rows = 3;
            } else {
                control.type = 'text';
                if (numerico) control.inputMode = 'numeric';
                if (sinOrtografia) control.spellcheck = false;
            }

            if (maxLongitud && !opciones) control.maxLength = maxLongitud;
            control.value = datos[nombre] ?? '';
            const error = elemento('span', 'field-error');
            error.id = `error-${nombre}`;
            error.hidden = true;
            grupo.append(label, control, error);
            campos.append(grupo);
        }
        formulario.append(campos);

        // Ejemplos dentro de los campos de texto; algunos cambian según otro campo.
        for (const campo of configuracion.filter(({ ejemplo }) => ejemplo)) {
            const control = campos.querySelector(`#${campo.nombre}`);
            const actualizar = () => {
                const valores = Object.fromEntries(new FormData(formulario));
                control.placeholder = typeof campo.ejemplo === 'function' ? campo.ejemplo(valores) : campo.ejemplo;
            };
            if (campo.ejemploSegun) campos.querySelector(`#${campo.ejemploSegun}`)?.addEventListener('change', actualizar);
            actualizar();
        }

        for (const campo of configuracion.filter(({ filtradoPor }) => filtradoPor)) {
            const origen = configuracion.find(({ nombre }) => nombre === campo.filtradoPor);
            const controlOrigen = campos.querySelector(`#${origen.nombre}`);
            const control = campos.querySelector(`#${campo.nombre}`);
            const actualizar = () => this.filtrarOpciones(control, campo, origen, controlOrigen.value);
            controlOrigen.addEventListener('change', actualizar);
            actualizar();
        }

        this.guardarBoton = boton('', `Guardar ${this.modulo.singular}`, 'save', 'button-primary');
        delete this.guardarBoton.dataset.accion;
        this.guardarBoton.type = 'submit';
        this.guardarBoton.disabled = Boolean(errorCatalogo);
        const acciones = elemento('div', 'form-actions');
        acciones.append(this.guardarBoton, boton('listar', 'Cancelar'));
        if (errorCatalogo) acciones.append(boton('reintentar-catalogo', this.modulo.recargarCatalogo ?? 'Recargar opciones'));
        formulario.append(acciones);
        formulario.addEventListener('input', () => { this.sucio = true; });
        formulario.addEventListener('change', () => { this.sucio = true; });
        this.panel.replaceChildren(formulario);
    }

    filtrarOpciones(control, campo, origen, valorOrigen) {
        const actual = control.value;
        const grupo = origen.opciones.find(opcion => opcion.valor === valorOrigen)?.grupo;
        const visibles = grupo === undefined ? [] : campo.opciones.filter(opcion => opcion.grupo === grupo);
        const indicacion = !valorOrigen
            ? `Selecciona primero ${origen.conArticulo ?? origen.etiqueta.toLowerCase()}`
            : visibles.length ? campo.indicacion ?? 'Selecciona una opción' : campo.sinOpcionesFiltradas ?? 'No hay opciones disponibles';
        control.replaceChildren(new Option(indicacion, ''), ...visibles.map(opcion => new Option(opcion.etiqueta, opcion.valor)));
        control.value = visibles.some(opcion => opcion.valor === actual) ? actual : '';
        control.disabled = Boolean(campo.deshabilitada) || visibles.length === 0;
    }

    valoresFormulario() {
        return Object.fromEntries(new FormData(this.panel.querySelector('form')));
    }

    bloquearGuardado(bloquear) {
        this.guardarBoton.disabled = bloquear;
    }

    bloquearEliminacion(bloquear) {
        this.eliminarBoton.disabled = bloquear;
    }

    erroresCampos(errores) {
        let primero;
        for (const { nombre } of this.modulo.campos) {
            const control = this.panel.querySelector(`#${nombre}`);
            const error = this.panel.querySelector(`#error-${nombre}`);
            const mensaje = errores[nombre];
            error.hidden = !mensaje;
            error.textContent = mensaje ?? '';
            if (mensaje) {
                control.setAttribute('aria-invalid', 'true');
                control.setAttribute('aria-describedby', error.id);
                primero ??= control;
            } else {
                control.removeAttribute('aria-invalid');
                control.removeAttribute('aria-describedby');
            }
        }
        primero?.focus();
    }

    detalle(registro, catalogos) {
        const contenido = elemento('div', 'panel-content');
        const datos = elemento('dl', 'detail-list');
        for (const { nombre, etiqueta, opciones } of this.modulo.campos) {
            const grupo = elemento('div');
            const coleccion = this.referencias[nombre];
            const valor = coleccion
                ? this.presentacion.describir(coleccion, registro[nombre], catalogos)
                : opciones?.find(opcion => opcion.valor === registro[nombre])?.etiqueta ?? registro[nombre];
            grupo.append(elemento('dt', '', etiqueta), elemento('dd', '', valor || 'Sin datos'));
            datos.append(grupo);
        }
        const acciones = elemento('div', 'form-actions');
        const editar = boton('editar', `Editar ${this.modulo.singular}`, 'pencil', 'button-primary');
        editar.dataset.id = String(registro.id);
        acciones.append(editar, boton('listar', 'Volver al listado', 'arrow-left'));
        contenido.append(datos, acciones);
        this.panel.replaceChildren(contenido);
    }

    confirmacion(registro, catalogos) {
        const contenido = elemento('div', 'panel-content');
        const acciones = elemento('div', 'form-actions');
        this.eliminarBoton = boton('eliminar', 'Confirmar eliminación', 'trash-2', 'button-danger');
        this.eliminarBoton.dataset.id = String(registro.id);
        acciones.append(boton('listar', 'Cancelar'), this.eliminarBoton);
        contenido.append(
            elemento('p', 'confirm-text', `¿Eliminar ${this.modulo.articulo} ${this.modulo.singular} «${this.modulo.etiqueta(registro, catalogos, this.presentacion.describir)}»?`),
            elemento('p', 'confirm-text', 'Esta acción no se puede deshacer.'),
            acciones,
        );
        this.panel.replaceChildren(contenido);
    }
}
