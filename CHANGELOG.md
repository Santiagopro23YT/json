# Historial de cambios

Los cambios se agrupan por su fecha en Git. Los identificadores corresponden a
commits del repositorio.

## Sin publicar

- **Validación de formato.** Los campos de texto tienen longitud máxima y se
  validan los formatos de documento (dígitos o pasaporte alfanumérico), nombres,
  código de programa y número de ficha. Los espacios repetidos se normalizan.
- **Matrículas filtradas por ficha.** El selector de cursos solo muestra los
  cursos de la ficha del aprendiz seleccionado.
- **Mensajes desacoplados.** Los mensajes de error se definen en la
  configuración de cada campo y el error de conexión muestra la URL real de la API.
- **Manifiesto del servidor.** Se añadió la descripción y se retiró la entrada
  `main`, que apuntaba a un archivo inexistente.
- **Barra superior simplificada.** Se retiró el ícono de usuario, que no tenía
  ninguna función y aparentaba ser un botón.
- **Arquitectura documentada.** Se describieron la configuración de los campos,
  las reglas de formato y el filtro de cursos en matrículas.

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
