export const matriculaVista = {
    nombre: 'Matrículas', singular: 'matrícula', articulo: 'la', icono: 'user-round', descripcion: 'Inscripciones a cursos',
    ayudaVacio: 'Una matrícula inscribe a un aprendiz en un curso de su ficha.',
    campos: [
        // Los cursos se filtran por la ficha del aprendiz seleccionado.
        {
            nombre: 'aprendizId', etiqueta: 'Aprendiz', grupo: registro => registro.fichaId,
            indicacion: 'Selecciona el aprendiz', conArticulo: 'el aprendiz',
        },
        {
            nombre: 'cursoId', etiqueta: 'Curso', grupo: registro => registro.fichaId, filtradoPor: 'aprendizId',
            indicacion: 'Selecciona el curso', conArticulo: 'el curso',
            sinOpcionesFiltradas: 'No hay cursos en la ficha de este aprendiz',
            mensajeFiltro: 'Selecciona un curso de la ficha del aprendiz.',
        },
    ],
    etiqueta: (registro, catalogos, describir) => `${describir('aprendices', registro.aprendizId, catalogos)} — ${describir('cursos', registro.cursoId, catalogos)}`,
    columnas: [
        ['Aprendiz', (registro, catalogos, describir) => describir('aprendices', registro.aprendizId, catalogos)],
        ['Curso', (registro, catalogos, describir) => describir('cursos', registro.cursoId, catalogos)],
    ],
};
