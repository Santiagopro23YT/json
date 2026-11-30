import { patron } from '../utils/formatos.js';

export const fichaVista = {
    nombre: 'Fichas', singular: 'ficha', articulo: 'la', icono: 'clipboard-list', descripcion: 'Fichas de formación',
    ayudaVacio: 'Cada ficha pertenece a un programa y reúne aprendices y cursos.',
    campos: [
        {
            nombre: 'numero', etiqueta: 'Número de ficha', numerico: true, maxLongitud: 10,
            formato: patron(/^\d+$/, 'Ingresa un número de ficha con solo dígitos.'), ejemplo: '3407799',
        },
        {
            nombre: 'programaId', etiqueta: 'Programa de formación', indicacion: 'Selecciona el programa de la ficha',
            conArticulo: 'el programa de formación',
        },
    ],
    etiqueta: (registro, catalogos, describir) => `${registro.numero} — ${describir('programas', registro.programaId, catalogos)}`,
    columnas: [['Ficha', registro => registro.numero], ['Programa', (registro, catalogos, describir) => describir('programas', registro.programaId, catalogos)]],
    seleccionable(registro, catalogos) {
        return catalogos.programas.has(String(registro.programaId));
    },
};
