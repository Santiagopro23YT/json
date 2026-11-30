import { patron } from '../utils/formatos.js';

export const fichaVista = {
    nombre: 'Fichas', singular: 'ficha', articulo: 'la', icono: 'clipboard-list', descripcion: 'Fichas de formación',
    campos: [
        {
            nombre: 'numero', etiqueta: 'Número de ficha', numerico: true, maxLongitud: 10,
            formato: patron(/^\d+$/, 'Ingresa un número de ficha con solo dígitos.'),
        },
        { nombre: 'programaId', etiqueta: 'Programa de formación' },
    ],
    etiqueta: (registro, catalogos, describir) => `${registro.numero} — ${describir('programas', registro.programaId, catalogos)}`,
    columnas: [['Ficha', registro => registro.numero], ['Programa', (registro, catalogos, describir) => describir('programas', registro.programaId, catalogos)]],
    seleccionable(registro, catalogos) {
        return catalogos.programas.has(String(registro.programaId));
    },
};
