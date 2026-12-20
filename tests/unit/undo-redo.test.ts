import { describe, expect, it } from 'vitest';
import { UndoRedoHistory } from '../../src/shared/structures/undo-redo.ts';

describe('UndoRedoHistory (H3.2)', () => {
  it('deshace (Ctrl+Z) y rehace (Ctrl+Y) acciones en orden LIFO', () => {
    const history = new UndoRedoHistory<string>();

    history.record('Agregar Dune');
    history.record('Cambiar estado a leyendo');
    history.record('Actualizar página a 120');

    expect(history.canUndo).toBe(true);
    expect(history.canRedo).toBe(false);

    expect(history.undo()).toBe('Actualizar página a 120');
    expect(history.undo()).toBe('Cambiar estado a leyendo');
    expect(history.undoCount).toBe(1);
    expect(history.redoCount).toBe(2);

    expect(history.redo()).toBe('Cambiar estado a leyendo');
    expect(history.undoCount).toBe(2);
    expect(history.redoCount).toBe(1);
  });

  it('limpia la pila de rehacer al registrar una nueva acción', () => {
    const history = new UndoRedoHistory<string>();
    history.record('Acción 1');
    history.record('Acción 2');
    history.undo();

    expect(history.canRedo).toBe(true);

    history.record('Acción 3');
    expect(history.canRedo).toBe(false);
    expect(history.redo()).toBeUndefined();
  });

  it('devuelve undefined si no hay nada que deshacer o rehacer', () => {
    const history = new UndoRedoHistory<string>();
    expect(history.undo()).toBeUndefined();
    expect(history.redo()).toBeUndefined();
  });
});