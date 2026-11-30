import { cantidad } from './academico_model.js';

export const instructorModelo = {
    singular: 'instructor',
    mensajeReferencia: 'El instructor seleccionado ya no está disponible.',
    unico: ['tipoDocumento', 'numeroDocumento'],
    duplicado: 'Ya existe un instructor con este tipo y número de documento.',
    dependencias: [['cursos', 'instructorId', n =>
        `El instructor está asignado a ${cantidad(n, 'curso', 'cursos')}. Asigna otro instructor a ${n === 1 ? 'ese curso' : 'esos cursos'} primero.`]],
};
