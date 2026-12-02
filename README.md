# Gestor de tareas – Módulo II

## Objetivo
Administrar tareas en memoria mediante funciones y métodos de arreglos de JavaScript. Aplicación de consola para Node.js 20 o superior, sin dependencias externas.

## Estructura
- `src/tareas.js`: once funciones públicas y una validación auxiliar.
- `src/main.js`: demostración de todas las operaciones.
- `tests/tareas.test.js`: pruebas positivas, negativas y límite.
- `package.json`: módulos ES y comandos.
- `evidencias/`: registros reales de ejecución y pruebas.

## Ejecución
Abrir la carpeta en VS Code y ejecutar `node --version`, `npm start` y `npm test`. También funcionan `node src/main.js` y `node --test`. No es necesario instalar paquetes.

## Decisiones de diseño
Los estados son pendiente, en_progreso y completada. El ID nuevo es el mayor ID existente más uno (o 1 si no hay tareas); puede reutilizarse un ID eliminado si era el mayor. El título se valida y se recortan espacios externos. Las modificaciones retornan arreglos nuevos; los objetos no modificados se comparten sin alterarlos. Los datos se pierden al cerrar el proceso. La demostración es automática, no un menú interactivo, como indica la guía.

## Funciones y métodos
| Función | Método | Responsabilidad |
|---|---|---|
| agregarTarea | spread, map | Crear tarea pendiente con ID único |
| listarTareas | spread | Copiar listado |
| buscarTareaPorId | find | Buscar una tarea o retornar null |
| actualizarEstadoTarea | map | Cambiar estado sin mutar |
| eliminarTarea | filter | Excluir un ID |
| filtrarPorEstado | filter | Seleccionar por estado |
| obtenerResumen | reduce | Contar los tres estados |
| hayTareasPendientes | some | Verificar si existe una pendiente |
| estanTodasCompletadas | every | Verificar que todas estén completadas y haya tareas |
| ordenarTareasPorTitulo | sort | Ordenar una copia alfabéticamente |
| obtenerTitulos | map | Extraer títulos |

## Sustentación
1. map transforma cada elemento; filter selecciona elementos; find devuelve la primera coincidencia o undefined (la función lo convierte en null).
2. return permite devolver el resultado y reutilizarlo desde main.js.
3. sort modifica el arreglo sobre el que opera; usamos spread antes de ordenar.
4. every devuelve true sobre un arreglo vacío; comprobamos length > 0 para devolver false en ese caso.
5. includes comprueba los estados autorizados; trim elimina espacios externos y permite detectar títulos vacíos. También comprobamos el tipo del título.
6. CP-05 y CP-12 verifican que actualizar y ordenar no alteran los datos originales; CP-01 y CP-07 comprueban altas y bajas. Los datos de prueba están congelados para detectar mutaciones.

## Evidencias
Los registros de consola y pruebas están incluidos. Para la entrega, tomar una captura propia de VS Code ejecutando npm start, tal como pide la guía. Estudiar las funciones y ejecutar las pruebas antes de sustentar.
