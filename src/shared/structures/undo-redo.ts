// Historia H3.2 · Pila para deshacer (Ctrl+Z) y rehacer (Ctrl+Y).
// Utiliza dos instancias de Stack<T>: una para acciones realizadas y otra para deshechas.
import { Stack } from './stack.ts';

export class UndoRedoHistory<T> {
  private readonly undoStack = new Stack<T>();
  private readonly redoStack = new Stack<T>();

  /** Registra una nueva acción del usuario y limpia el historial de rehacer. */
  record(action: T): void {
    this.undoStack.push(action);
    this.redoStack.clear();
  }

  /** Deshace la última acción (Ctrl+Z) y la mueve a la pila de rehacer. */
  undo(): T | undefined {
    const action = this.undoStack.pop();
    if (action === undefined) return undefined;
    this.redoStack.push(action);
    return action;
  }

  /** Rehace la última acción deshecha (Ctrl+Y) y la devuelve a la pila de deshacer. */
  redo(): T | undefined {
    const action = this.redoStack.pop();
    if (action === undefined) return undefined;
    this.undoStack.push(action);
    return action;
  }

  get canUndo(): boolean {
    return !this.undoStack.isEmpty();
  }

  get canRedo(): boolean {
    return !this.redoStack.isEmpty();
  }

  get undoCount(): number {
    return this.undoStack.size;
  }

  get redoCount(): number {
    return this.redoStack.size;
  }
}