// Estados permitidos por la guía.
const ESTADOS = ['pendiente', 'en_progreso', 'completada'];

// Función auxiliar: evita aceptar estados incorrectos.
function validarEstado(estado) {
    if (!ESTADOS.includes(estado)) throw new Error('Estado inválido');
}

// RF-01: crea una tarea con un ID superior al mayor existente.
export function agregarTarea(tareas, titulo) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
        throw new Error('El título es obligatorio');
    }
    const id = Math.max(0, ...tareas.map(tarea => tarea.id)) + 1;
    const nueva = { id, titulo: titulo.trim(), estado: 'pendiente' };
    return [...tareas, nueva];
}

// RF-02: devuelve una copia del arreglo.
export function listarTareas(tareas) {
    return [...tareas];
}

// RF-03: find busca la primera coincidencia; si no existe retorna null.
export function buscarTareaPorId(tareas, id) {
    return tareas.find(tarea => tarea.id === id) ?? null;
}

// RF-04: map crea otro arreglo; spread copia el objeto que cambia.
export function actualizarEstadoTarea(tareas, id, estado) {
    validarEstado(estado);
    if (!buscarTareaPorId(tareas, id)) throw new Error('Tarea inexistente');
    return tareas.map(tarea => tarea.id === id ? { ...tarea, estado } : tarea);
}

// RF-05: filter conserva todas las tareas excepto la indicada.
export function eliminarTarea(tareas, id) {
    return tareas.filter(tarea => tarea.id !== id);
}

// RF-06: filter conserva las tareas del estado solicitado.
export function filtrarPorEstado(tareas, estado) {
    validarEstado(estado);
    return tareas.filter(tarea => tarea.estado === estado);
}

// RF-07: reduce acumula los contadores en un objeto nuevo.
export function obtenerResumen(tareas) {
    return tareas.reduce((resumen, tarea) => {
        resumen[tarea.estado]++;
        return resumen;
    }, { pendiente: 0, en_progreso: 0, completada: 0 });
}

// RF-08: some verifica si al menos una tarea está pendiente.
export function hayTareasPendientes(tareas) {
    return tareas.some(tarea => tarea.estado === 'pendiente');
}

// RF-09: every verifica todas; evitamos true cuando no hay tareas.
export function estanTodasCompletadas(tareas) {
    return tareas.length > 0 && tareas.every(tarea => tarea.estado === 'completada');
}

// RF-10: sort ordena una copia, no el arreglo original.
export function ordenarTareasPorTitulo(tareas) {
    return [...tareas].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
}

// RF-11: map transforma cada objeto en su título.
export function obtenerTitulos(tareas) {
    return tareas.map(tarea => tarea.titulo);
}
