import { TIPOS_DOCUMENTO } from '../config/catalogos.js';
import { soloLetras } from '../utils/formatos.js';

const seleccionDocumento = TIPOS_DOCUMENTO.map(tipo => ({ valor: tipo, etiqueta: tipo }));

function formatoDocumento(valor, { tipoDocumento }) {
    if (tipoDocumento === 'Pasaporte') {
        return /^[A-Z0-9]{5,15}$/.test(valor) ? undefined : 'Usa entre 5 y 15 letras o dígitos, sin espacios ni símbolos.';
    }
    return /^\d{5,12}$/.test(valor) ? undefined : 'Usa entre 5 y 12 dígitos, sin puntos ni espacios.';
}

export const identificacion = [
    { nombre: 'tipoDocumento', etiqueta: 'Tipo de documento', opciones: seleccionDocumento },
    {
        nombre: 'numeroDocumento', etiqueta: 'Número de documento', mayusculas: true, sinOrtografia: true,
        mensajeVacio: 'Ingresa el número de documento.', maxLongitud: 15, formato: formatoDocumento,
    },
    { nombre: 'nombres', etiqueta: 'Nombres', maxLongitud: 60, formato: soloLetras },
    { nombre: 'apellidos', etiqueta: 'Apellidos', maxLongitud: 60, formato: soloLetras },
];
export const nombrePersona = ({ nombres, apellidos }) => [nombres, apellidos].filter(Boolean).join(' ');
export const documento = ({ tipoDocumento, numeroDocumento }) => [tipoDocumento, numeroDocumento].filter(Boolean).join(' ');
