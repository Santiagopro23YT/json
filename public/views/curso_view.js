export const cursoVista = {
    nombre: 'Cursos', singular: 'curso', articulo: 'el', icono: 'book-open', descripcion: 'Oferta de cursos',
    ayudaVacio: 'Cada curso pertenece a una ficha y tiene un instructor asignado.',
    campos: [
        { nombre: 'nombre', etiqueta: 'Nombre del curso', maxLongitud: 100, ejemplo: 'Fundamentos de Java' },
        {
            nombre: 'fichaId', etiqueta: 'Ficha de formación', indicacion: 'Selecciona la ficha del curso',
            conArticulo: 'la ficha de formación',
        },
        {
            nombre: 'instructorId', etiqueta: 'Instructor', indicacion: 'Selecciona el instructor del curso',
            conArticulo: 'el instructor',
        },
    ],
    etiqueta: registro => registro.nombre,
    columnas: [
        ['Curso', registro => registro.nombre],
        ['Ficha', (registro, catalogos, describir) => describir('fichas', registro.fichaId, catalogos)],
        ['Instructor', (registro, catalogos, describir) => describir('instructores', registro.instructorId, catalogos)],
    ],
    opcion(registro, etiqueta, catalogos, describir) {
        return catalogos.fichas
            ? etiqueta + ' · ' + describir('fichas', registro.fichaId, catalogos)
            : etiqueta;
    },
};
