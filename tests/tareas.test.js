import test from 'node:test';
import assert from 'node:assert/strict';
import * as f from '../src/tareas.js';

// Datos congelados para detectar modificaciones accidentales.
const tareas = Object.freeze([
    Object.freeze({id: 1, titulo: 'JavaScript', estado: 'pendiente'}),
    Object.freeze({id: 2, titulo: 'Git', estado: 'en_progreso'}),
    Object.freeze({id: 3, titulo: 'Algoritmos', estado: 'completada'})
]);
test('CP-01: agregar título válido', () => {
    const r = f.agregarTarea(tareas, ' Nueva ');
    assert.deepEqual(r[3], {id: 4, titulo: 'Nueva', estado: 'pendiente'});
    assert.equal(tareas.length, 3);
    assert.equal(f.agregarTarea([], 'Primera')[0].id, 1);
});
test('CP-02: rechazar espacios', () => assert.throws(() => f.agregarTarea(tareas, '  '), /título/));
test('CP-03: listar vacío', () => assert.deepEqual(f.listarTareas([]), []));
test('CP-04: buscar inexistente', () => assert.equal(f.buscarTareaPorId(tareas, 999), null));
test('CP-05: actualizar sin mutar', () => {
    const r = f.actualizarEstadoTarea(tareas, 1, 'completada');
    assert.deepEqual(r, [{...tareas[0], estado:'completada'}, tareas[1], tareas[2]]);
    assert.equal(tareas[0].estado, 'pendiente');
    assert.notEqual(r, tareas);
});
test('CP-06: estado inválido', () => assert.throws(() => f.actualizarEstadoTarea(tareas, 1, 'cancelada'), /Estado inválido/));
test('CP-07: eliminar', () => { assert.deepEqual(f.eliminarTarea(tareas, 2), [tareas[0], tareas[2]]); assert.equal(tareas.length, 3); });
test('CP-08: filtrar pendientes', () => assert.deepEqual(f.filtrarPorEstado(tareas, 'pendiente'), [tareas[0]]));
test('CP-09: resumen', () => assert.deepEqual(f.obtenerResumen(tareas), {pendiente:1, en_progreso:1, completada:1}));
test('CP-10: hay pendientes', () => assert.equal(f.hayTareasPendientes(tareas), true));
test('CP-11: every vacío', () => assert.equal(f.estanTodasCompletadas([]), false));
test('CP-12: ordenar sin mutar', () => { assert.deepEqual(f.ordenarTareasPorTitulo(tareas), [tareas[2], tareas[1], tareas[0]]); assert.equal(tareas[0].id, 1); });
test('CP-13: títulos', () => assert.deepEqual(f.obtenerTitulos(tareas), ['JavaScript','Git','Algoritmos']));
test('Extra: buscar existente', () => assert.equal(f.buscarTareaPorId(tareas, 2), tareas[1]));
test('Extra: actualizar inexistente', () => assert.throws(() => f.actualizarEstadoTarea(tareas, 99, 'pendiente'), /inexistente/));
test('Extra: eliminar inexistente devuelve copia', () => { const r = f.eliminarTarea(tareas, 99); assert.deepEqual(r, tareas); assert.notEqual(r, tareas); });
test('Extra: filtro inválido', () => assert.throws(() => f.filtrarPorEstado(tareas, 'cancelada')));
test('Extra: resumen vacío', () => assert.deepEqual(f.obtenerResumen([]), {pendiente:0,en_progreso:0,completada:0}));
test('Extra: todas completadas', () => { assert.equal(f.estanTodasCompletadas([tareas[2]]), true); assert.equal(f.estanTodasCompletadas(tareas), false); });
test('Extra: sin pendientes', () => assert.equal(f.hayTareasPendientes([]), false));
test('Extra: listar devuelve copia', () => { const r = f.listarTareas(tareas); assert.deepEqual(r,tareas); assert.notEqual(r,tareas); });
test('Extra: título no textual', () => assert.throws(() => f.agregarTarea(tareas, 123)));
