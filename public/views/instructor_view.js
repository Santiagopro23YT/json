import { crearIdentificacion, nombrePersona, documento } from './identificacion_view.js';

export const instructorVista = {
    nombre: 'Instructores', singular: 'instructor', articulo: 'el', icono: 'presentation', descripcion: 'Equipo de formación',
    ayudaVacio: 'Los instructores se asignan a los cursos.',
    campos: crearIdentificacion({ documento: '12345678', nombres: 'Carlos', apellidos: 'Ramírez' }),
    etiqueta: nombrePersona,
    columnas: [['Instructor', nombrePersona], ['Documento', documento]],
    opcion(registro, etiqueta) {
        return etiqueta + ' · ' + documento(registro);
    },
};
