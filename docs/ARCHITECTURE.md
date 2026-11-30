# Arquitectura del aplicativo

El navegador ejecuta la interfaz y la lógica MVC mediante módulos JavaScript.
JSON Server sirve la interfaz desde `public/`, expone la API REST en el mismo
origen y persiste los registros en [`server/db.json`](../server/db.json).

## Estructura y responsabilidades

| Ruta | Responsabilidad |
|---|---|
| `public/index.html` y `public/app.js` | Estructura HTML, inicialización, registro de pantallas y coordinación de la navegación por fragmentos como `/#aprendices`. También avisa si se abandona un formulario con cambios sin guardar. |
| `public/tema_inicial.js` | Script bloqueante del `<head>` que aplica el modo claro u oscuro antes de pintar la página, según la elección guardada o la preferencia del sistema. |
| `public/config/` | Configuración del aplicativo, registro de módulos y valores de catálogo compartidos. La URL de la API se obtiene de `window.location.origin`. |
| `public/models/` | Reglas por entidad y lógica compartida de consultas, escritura, validación de referencias y dependencias entre registros. |
| `public/controllers/` | Coordinación de vistas y modelos. El controlador CRUD compartido procesa eventos, valida formularios y coordina respuestas y errores. |
| `public/views/` | Formularios, listados con búsqueda y orden, detalles, confirmaciones, estados vacíos y mensajes. Incluye las vistas del Dashboard (con el número de registros por módulo), de navegación y del selector de tema (`tema_view.js`). |
| `public/services/` | Cliente HTTP compartido para las peticiones a JSON Server y el tratamiento de errores. |
| `public/utils/` y `public/assets/` | Utilidades del DOM, reglas de formato reutilizables (`formatos.js`) y recursos estáticos como estilos, logo e iconos. Los íconos se dibujan como máscara CSS para tomar el color del texto. |
| `server/` | Manifiesto de npm, archivo de bloqueo y base JSON. El comando de arranque sirve `public/` como directorio estático. |

Cada módulo académico tiene un `modulo_model.js`, un
`modulo_controller.js` y un `modulo_view.js`, con el nombre de la entidad en
singular y sin tildes. El controlador específico conecta su modelo y su vista
con los componentes CRUD compartidos.

El flujo de escritura es **vista → controlador → modelo → cliente HTTP →
JSON Server**. La interfaz presenta el resultado y conserva los valores del
formulario si hay un error.

## Configuración de los campos

Cada vista declara sus campos en `campos`. El controlador CRUD compartido
normaliza los valores (recorta los extremos, reduce los espacios repetidos en
campos de una línea y aplica mayúsculas cuando se indica) y luego los valida con
estas propiedades:

| Propiedad | Uso |
|---|---|
| `opcional` | Permite dejar el campo vacío. |
| `mensajeVacio` | Mensaje propio cuando un campo obligatorio está vacío. |
| `maxLongitud` | Longitud máxima. También fija el atributo `maxlength` del control. |
| `formato(valor, datos)` | Regla que devuelve un mensaje si el valor no es válido. Recibe los demás valores del formulario. |
| `grupo(registro)` | En un selector, calcula el grupo de cada opción a partir del registro relacionado. |
| `filtradoPor` | En un selector, muestra solo las opciones del mismo grupo que la opción elegida en el campo indicado. |
| `mensajeFiltro` y `sinOpcionesFiltradas` | Mensaje si la selección no coincide con el grupo y texto cuando no hay opciones para el grupo. |
| `ejemplo` | Texto de ejemplo (placeholder) de un campo de texto. Puede ser una función que recibe los valores del formulario. |
| `ejemploSegun` | Campo cuyo cambio actualiza el ejemplo, como el tipo de documento para el número de documento. |
| `indicacion` | Primera opción de un selector, por ejemplo "Selecciona la ficha del aprendiz". |
| `conArticulo` | Nombre del campo con su artículo, como "la ficha de formación", para los mensajes "Selecciona…" y "Selecciona primero…". |

Cada vista define además `ayudaVacio`, la frase que acompaña al estado vacío
del listado. Cada modelo que otros registros referencian define
`mensajeReferencia`, el aviso que aparece si el registro seleccionado se
elimina mientras se completa un formulario. Los campos opcionales muestran "(opcional)" junto a su etiqueta.

## Apariencia

Los colores, espaciados y radios se definen como variables en `:root` dentro de
`styles.css`. El modo oscuro redefine los colores bajo
`:root[data-tema="oscuro"]`. El botón de la barra superior alterna el modo y
guarda la elección en el navegador; sin elección guardada, el aplicativo sigue
la preferencia del sistema.

Reglas de formato vigentes:

| Campo | Regla |
|---|---|
| Número de documento | CC, TI y CE: de 5 a 12 dígitos. Pasaporte: de 5 a 15 letras o dígitos. |
| Nombres y apellidos | Letras, espacios, apóstrofos, puntos o guiones; hasta 60 caracteres. |
| Código de programa | Letras, dígitos o guiones sin espacios; hasta 20 caracteres. |
| Nombre de programa y de curso | Hasta 120 y 100 caracteres. |
| Número de ficha | Solo dígitos; hasta 10. |
| Observación de calificación | Opcional; hasta 500 caracteres. |

En el formulario de matrículas, el selector de cursos permanece bloqueado hasta
elegir un aprendiz y luego muestra solo los cursos de su ficha.

## Entidades y relaciones

| Entidad | Referencias y reglas principales |
|---|---|
| Programa | Código único. Una ficha referencia su programa por `programaId`. |
| Ficha | Número único. Cada ficha pertenece a un programa. |
| Aprendiz | Cada aprendiz pertenece a una ficha mediante `fichaId`. La combinación de tipo y número de documento es única entre aprendices. |
| Instructor | La combinación de tipo y número de documento es única entre instructores. |
| Curso | Pertenece a una ficha mediante `fichaId` y tiene un instructor asignado mediante `instructorId`. |
| Matrícula | Relaciona un aprendiz y un curso de la misma ficha mediante `aprendizId` y `cursoId`. La pareja es única. |
| Calificación | Referencia una matrícula mediante `matriculaId`. Se permite una calificación por matrícula, con resultado Aprobado o No aprobado y observación opcional. |

La aplicación bloquea eliminaciones cuando existen registros dependientes. El
mensaje indica cuántos registros relacionados lo impiden y qué hacer para
continuar; cada modelo lo define en `dependencias`, como texto o como una
función que recibe esa cantidad. Una matrícula impide cambiar la ficha del aprendiz o del curso. Si la
matrícula tiene una calificación, también se bloquea su reasignación. La
matrícula asociada a una calificación se conserva durante la edición.

Estas reglas se ejecutan en el navegador. Una petición directa a la API de
JSON Server puede omitir esas validaciones. Usa datos ficticios en el entorno
de desarrollo.

Para iniciar el servidor, consulta la [guía de instalación](INSTALLATION.md).
