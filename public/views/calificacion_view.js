const RESULTADOS = [
    { valor: 'aprobado', etiqueta: 'Aprobado' },
    { valor: 'no_aprobado', etiqueta: 'No aprobado' },
];

const resultado = valor => RESULTADOS.find(opcion => opcion.valor === valor)?.etiqueta ?? '';

export const calificacionVista = {
    nombre: 'Calificaciones', singular: 'calificación', articulo: 'la', icono: 'clipboard-check', descripcion: 'Resultados académicos',
    ayudaVacio: 'Cada matrícula puede tener una calificación.',
    campos: [
        {
            nombre: 'matriculaId', etiqueta: 'Matrícula', fija: true,
            indicacion: 'Selecciona la matrícula', conArticulo: 'la matrícula',
        },
        {
            nombre: 'resultado', etiqueta: 'Resultado', opciones: RESULTADOS,
            indicacion: 'Selecciona el resultado', conArticulo: 'el resultado',
        },
        {
            nombre: 'observacion', etiqueta: 'Observación', opcional: true, multilinea: true, maxLongitud: 500,
            ejemplo: 'Excelente desempeño',
        },
    ],
    etiqueta: (registro, catalogos, describir) => describir('matriculas', registro.matriculaId, catalogos),
    columnas: [
        ['Matrícula', (registro, catalogos, describir) => describir('matriculas', registro.matriculaId, catalogos)],
        ['Resultado', registro => resultado(registro.resultado)],
    ],
};
