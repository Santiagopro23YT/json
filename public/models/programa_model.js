import { cantidad } from './academico_model.js';

export const programaModelo = {
    singular: 'programa',
    mensajeReferencia: 'El programa seleccionado ya no está disponible.',
    unico: ['codigo'],
    duplicado: 'Ya existe un programa con este código.',
    dependencias: [['fichas', 'programaId', n =>
        `El programa tiene ${cantidad(n, 'ficha asociada', 'fichas asociadas')}. ${n === 1 ? 'Elimínala o asígnala' : 'Elimínalas o asígnalas'} a otro programa primero.`]],
};
