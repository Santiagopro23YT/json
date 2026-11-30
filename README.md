# Mini proyecto JSON

Aplicativo web académico desarrollado por **Samuel Santiago Ramirez Fierro** para
Análisis y Desarrollo de Software (ADSO), ficha 3407799.

El aplicativo permite registrar y consultar programas, fichas, aprendices,
instructores, cursos, matrículas y calificaciones. Su objetivo es organizar el
flujo académico desde la creación de un programa hasta el registro del resultado
de una matrícula.

**Versión actual:** 1.0.0. Consulta el [historial de cambios](CHANGELOG.md).

## Funcionalidades

- Registro, consulta, edición y eliminación en los siete módulos académicos.
- Validación de formato en documentos, nombres, códigos de programa y números de
  ficha, con rechazo de registros duplicados.
- Reglas entre registros: bloqueo de eliminaciones con registros relacionados,
  matrículas limitadas a los cursos de la ficha del aprendiz y una calificación
  por matrícula.
- Formularios con ejemplos en los campos y aviso al salir con cambios sin guardar.
- Listados con búsqueda, orden por columna y número de registros.
- Modo claro y oscuro, y diseño adaptado a pantallas móviles.

## Tecnologías

- HTML, CSS y JavaScript nativo con módulos ES.
- Node.js, npm y JSON Server para servir la interfaz, exponer la API REST y guardar los datos.
- Arquitectura Modelo–Vista–Controlador (MVC).

## Ejecución rápida

Desde la raíz del repositorio, ejecuta:

```text
cd server
npm ci
npm start
```

Abre `http://localhost:3000/` en el navegador.

## Limitaciones conocidas

La versión 1.0.0 está pensada para uso académico y de demostración:

- Las validaciones y reglas entre registros se ejecutan en el navegador. Una
  petición directa a la API de JSON Server puede omitirlas.
- No incluye pruebas automatizadas; los cambios se verifican manualmente en `qa`.
- JSON Server es una herramienta de desarrollo y no está pensada para
  producción ni para muchos usuarios simultáneos.
- No hay inicio de sesión ni gestión de usuarios: cualquier persona con acceso
  al aplicativo puede modificar los datos.

## Documentación

- [Instalación y solución de problemas](docs/INSTALLATION.md)
- [Arquitectura y relaciones entre entidades](docs/ARCHITECTURE.md)
- [Historial de cambios](CHANGELOG.md)
- [Guía de colaboración](CONTRIBUTING.md)
- [Convenciones de commits y autoría](docs/COMMITS.md)
