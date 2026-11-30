import { patron } from '../utils/formatos.js';

export const programaVista = {
    nombre: 'Programas', singular: 'programa', articulo: 'el', icono: 'graduation-cap', descripcion: 'Programas de formación',
    ayudaVacio: 'Los programas agrupan las fichas de formación.',
    campos: [
        {
            nombre: 'codigo', etiqueta: 'Código', mayusculas: true, sinOrtografia: true, maxLongitud: 20,
            formato: patron(/^[A-Z0-9-]+$/, 'Usa solo letras, dígitos o guiones, sin espacios.'), ejemplo: 'ADSO',
        },
        { nombre: 'nombre', etiqueta: 'Nombre', maxLongitud: 120, ejemplo: 'Análisis y Desarrollo de Software' },
    ],
    etiqueta: registro => registro.nombre,
    columnas: [['Programa', registro => registro.nombre], ['Código', registro => registro.codigo]],
    opcion(registro, etiqueta) {
        return registro.codigo ? registro.codigo + ' — ' + etiqueta : etiqueta;
    },
};
