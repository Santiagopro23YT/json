import { mismoId, impedirSiHayRelacion, cantidad } from './academico_model.js';

export const aprendizModelo = {
    singular: 'aprendiz',
    mensajeReferencia: 'El aprendiz seleccionado ya no está disponible.',
    referencias: { fichaId: 'fichas' },
    unico: ['tipoDocumento', 'numeroDocumento'],
    duplicado: 'Ya existe un aprendiz con este tipo y número de documento.',
    dependencias: [['matriculas', 'aprendizId', n =>
        `No se puede eliminar el aprendiz porque tiene ${cantidad(n, 'matrícula', 'matrículas')}. ${n === 1 ? 'Elimínala' : 'Elimínalas'} primero.`]],
    async validar({ datos, anterior, api }) {
        if (anterior && !mismoId(datos.fichaId, anterior.fichaId)) {
            await impedirSiHayRelacion(api, 'matriculas', 'aprendizId', anterior.id, n =>
                `No se puede cambiar la ficha del aprendiz porque tiene ${cantidad(n, 'matrícula', 'matrículas')}.`);
        }
    },
};
