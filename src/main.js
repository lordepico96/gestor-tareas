import { agregarTarea, listarTareas, buscarTareaPorId, actualizarEstadoTarea,
    eliminarTarea, filtrarPorEstado, obtenerResumen, hayTareasPendientes,
    estanTodasCompletadas, ordenarTareasPorTitulo, obtenerTitulos } from './tareas.js';

// Colección inicial con los tres estados autorizados.
let tareas = [
    { id: 1, titulo: 'Estudiar JavaScript', estado: 'pendiente' },
    { id: 2, titulo: 'Practicar Git', estado: 'en_progreso' },
    { id: 3, titulo: 'Instalar Node.js', estado: 'completada' }
];
console.log('=== GESTOR DE TAREAS ===');
console.log('\nColección inicial:');
console.table(listarTareas(tareas));

// Cada modificación devuelve un arreglo nuevo que guardamos en tareas.
tareas = agregarTarea(tareas, 'Crear repositorio');
tareas = agregarTarea(tareas, 'Preparar exposición');
tareas = agregarTarea(tareas, 'Ejecutar pruebas');
console.log('\nTres tareas agregadas:');
console.table(listarTareas(tareas));
console.log('\nBuscar ID 2:', buscarTareaPorId(tareas, 2));
tareas = actualizarEstadoTarea(tareas, 2, 'completada');
console.log('\nEstado actualizado:', buscarTareaPorId(tareas, 2));
console.log('\nTareas pendientes:');
console.table(filtrarPorEstado(tareas, 'pendiente'));
console.log('\nResumen:', obtenerResumen(tareas));
console.log('¿Hay pendientes?', hayTareasPendientes(tareas));
console.log('¿Todas completadas?', estanTodasCompletadas(tareas));
console.log('\nOrden alfabético:');
console.table(ordenarTareasPorTitulo(tareas));
console.log('\nTítulos:', obtenerTitulos(tareas));
tareas = eliminarTarea(tareas, 3);
console.log('\nDespués de eliminar ID 3:');
console.table(listarTareas(tareas));
// Capturamos un error para mostrar la validación sin detener el programa.
try { agregarTarea(tareas, '   '); } catch (error) { console.log('Validación:', error.message); }
try { actualizarEstadoTarea(tareas, 1, 'cancelada'); } catch (error) { console.log('Validación:', error.message); }
