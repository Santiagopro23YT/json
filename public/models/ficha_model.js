import { cantidad } from './academico_model.js';

export const fichaModelo = {
    singular: 'ficha',
    mensajeReferencia: 'La ficha seleccionada ya no está disponible.',
    referencias: { programaId: 'programas' },
    unico: ['numero'],
    duplicado: 'Ya existe una ficha con este número.',
    dependencias: [
        ['aprendices', 'fichaId', n =>
            `La ficha tiene ${cantidad(n, 'aprendiz asociado', 'aprendices asociados')}. ${n === 1 ? 'Elimínalo o cámbialo' : 'Elimínalos o cámbialos'} de ficha primero.`],
        ['cursos', 'fichaId', n =>
            `La ficha tiene ${cantidad(n, 'curso asociado', 'cursos asociados')}. ${n === 1 ? 'Elimínalo o cámbialo' : 'Elimínalos o cámbialos'} de ficha primero.`],
    ],
};
