// Cada regla recibe el valor ya normalizado y devuelve un mensaje cuando no es válido.
export const patron = (expresion, mensaje) => valor => expresion.test(valor) ? undefined : mensaje;

export const soloLetras = patron(
    /^\p{L}[\p{L}\p{M} '.-]*$/u,
    'Usa solo letras, espacios, apóstrofos, puntos o guiones.',
);
