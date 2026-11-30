import { mismoId, impedirSiHayRelacion, cantidad } from './academico_model.js';

export const cursoModelo = {
    singular: 'curso',
    mensajeReferencia: 'El curso seleccionado ya no está disponible.',
    referencias: { fichaId: 'fichas', instructorId: 'instructores' },
    dependencias: [['matriculas', 'cursoId', n =>
        `El curso tiene ${cantidad(n, 'matrícula asociada', 'matrículas asociadas')}. ${n === 1 ? 'Elimínala' : 'Elimínalas'} primero.`]],
    async validar({ datos, anterior, api }) {
        if (anterior && !mismoId(datos.fichaId, anterior.fichaId)) {
            await impedirSiHayRelacion(api, 'matriculas', 'cursoId', anterior.id, n =>
                `No se puede cambiar la ficha del curso porque tiene ${cantidad(n, 'matrícula asociada', 'matrículas asociadas')}.`);
        }
    },
};
