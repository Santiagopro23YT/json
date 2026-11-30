import { TIPOS_DOCUMENTO } from '../config/catalogos.js';
import { soloLetras } from '../utils/formatos.js';

const seleccionDocumento = TIPOS_DOCUMENTO.map(tipo => ({ valor: tipo, etiqueta: tipo }));

function formatoDocumento(valor, { tipoDocumento }) {
    if (tipoDocumento === 'Pasaporte') {
        return /^[A-Z0-9]{5,15}$/.test(valor) ? undefined : 'Usa entre 5 y 15 letras o dígitos, sin espacios ni símbolos.';
    }
    return /^\d{5,12}$/.test(valor) ? undefined : 'Usa entre 5 y 12 dígitos, sin puntos ni espacios.';
}

// Crea los campos de identificación con los ejemplos propios de cada módulo.
export function crearIdentificacion({ documento, nombres, apellidos }) {
    return [
        {
            nombre: 'tipoDocumento', etiqueta: 'Tipo de documento', opciones: seleccionDocumento,
            indicacion: 'Selecciona el tipo de documento', conArticulo: 'el tipo de documento',
        },
        {
            nombre: 'numeroDocumento', etiqueta: 'Número de documento', mayusculas: true, sinOrtografia: true,
            mensajeVacio: 'Ingresa el número de documento.', maxLongitud: 15, formato: formatoDocumento,
            ejemplo: ({ tipoDocumento }) => tipoDocumento === 'Pasaporte' ? 'AB123456' : documento,
            ejemploSegun: 'tipoDocumento',
        },
        { nombre: 'nombres', etiqueta: 'Nombres', maxLongitud: 60, formato: soloLetras, ejemplo: nombres },
        { nombre: 'apellidos', etiqueta: 'Apellidos', maxLongitud: 60, formato: soloLetras, ejemplo: apellidos },
    ];
}
export const nombrePersona = ({ nombres, apellidos }) => [nombres, apellidos].filter(Boolean).join(' ');
export const documento = ({ tipoDocumento, numeroDocumento }) => [tipoDocumento, numeroDocumento].filter(Boolean).join(' ');
