# Historial de cambios

Los cambios se agrupan por su fecha en Git. Los identificadores corresponden a
commits del repositorio. Cada versión publicada indica qué fechas incluye.

## Versión 1.0.0

Primera versión estable del aplicativo. Incluye todos los cambios hasta el
2026-11-30: los siete módulos académicos con sus reglas entre registros, la
validación de formato, las mejoras de formularios y listados, el modo claro y
oscuro, y la documentación de instalación, arquitectura y colaboración.
Consulta las [limitaciones conocidas](README.md#limitaciones-conocidas) de esta
versión.

## 2026-11-30

- **`13fa56b` · Funcionalidades y pruebas aisladas documentadas.** Se listaron
  las funcionalidades en el README, se explicó cómo probar con una copia de
  `db.json` y se ajustó el formato de descripción de los Pull Requests.
- **`c54a663` · Plantilla de datos excluida.** Se añadió `plantilla.txt` a
  `.gitignore` para no publicar los datos de ejemplo locales.
- **`cd4a293` · Historial fechado.** Se registró la corrección de mensajes con
  su fecha e identificadores y se añadió la entrada del commit `2ba280b`.
- **`39dff19` · Documentación de los mensajes.** Se describieron las
  propiedades `conArticulo` y `mensajeReferencia` de los campos y modelos.
- **`35e16e6` · Mensajes corregidos.** Los avisos de cambio de ficha indican la
  cantidad real de matrículas, los mensajes "Selecciona…" y "Selecciona
  primero…" llevan artículo, cada módulo tiene su aviso de registro seleccionado
  no disponible y las etiquetas de los botones de fila para lectores de pantalla
  nombran el tipo de registro.

## 2026-11-29

- **`2ba280b` · Historial y guías completados.** Se fecharon las mejoras de
  interfaz, se explicó cómo descartar los cambios de JSON Server en `db.json` y
  se documentó que el bloqueo de eliminaciones informa la cantidad.
- **`ee4163a` · Documentación de la interfaz.** Se describieron las propiedades
  de ejemplo, indicación y ayuda de los campos, las variables de apariencia y el
  selector de modo.
- **`6c13ec7` · Modo oscuro.** Botón en la barra superior para elegir entre modo
  claro y oscuro. La elección se recuerda y, sin elección guardada, se usa la
  preferencia del sistema. El logo se muestra en blanco en el modo oscuro.
- **`87b4516` · Formularios, listados y navegación.** Ejemplos dentro de los
  campos, indicaciones en los selectores y marca "(opcional)". Búsqueda, orden
  por columna, número de registros, acciones de fila con ícono y estados vacíos
  con botón para registrar. Ruta "Módulo › Pantalla" en la barra superior,
  contadores en el inicio, aviso al salir de un formulario con cambios, avisos
  con íconos y confirmación de eliminación en rojo. Colores, espaciados,
  grosores de letra e íconos unificados en variables y máscaras CSS.
- **`ea94fe3` · Eliminaciones bloqueadas más claras.** Los mensajes indican
  cuántos registros relacionados impiden eliminar y qué hacer para continuar.
- **`cdb6766` · Logo optimizado.** El logo pasó de 602 KB a 6 KB sin pérdida
  visible.
- **`00c742c` · Arquitectura documentada.** Se describieron la configuración de
  los campos, las reglas de formato y el filtro de cursos en matrículas.
- **`6c9cb36` · Barra superior simplificada.** Se retiró el ícono de usuario,
  que no tenía ninguna función y aparentaba ser un botón.
- **`158d564` · Manifiesto del servidor.** Se añadió la descripción y se retiró
  la entrada `main`, que apuntaba a un archivo inexistente.
- **`b981257` · Matrículas filtradas por ficha.** El selector de cursos solo
  muestra los cursos de la ficha del aprendiz seleccionado.
- **`bafc1d3` · Validación de formato.** Los campos de texto tienen longitud
  máxima y se validan los formatos de documento, nombres, código de programa y
  número de ficha. Los mensajes de error se definen en la configuración de cada
  campo y el error de conexión muestra la URL real de la API.

## 2026-11-25

- **`c79ddf7` · Documentación reorganizada.** Se distribuyó la documentación en
  guías de instalación, arquitectura, colaboración y commits, además de este
  historial.
- **`fd56009` · Arranque unificado.** Se trasladó el frontend a `public/`, se
  incorporó `npm start` y se configuró la interfaz para consumir la API desde
  el mismo origen.
- **`090cf19` · Reorganización MVC.** Se separaron los modelos, controladores
  y vistas de los siete módulos. Se mantuvo el CRUD compartido y se extrajeron
  de `app.js` el Dashboard y la navegación.
- **`f175149` · Implementación inicial del aplicativo.** Se incorporaron el
  Dashboard adaptable, la navegación sin recargas y las operaciones de registro,
  consulta, edición y eliminación de los siete módulos. Se añadió persistencia
  con JSON Server y validación de referencias y duplicados.

Consulta la [arquitectura actual](docs/ARCHITECTURE.md).
