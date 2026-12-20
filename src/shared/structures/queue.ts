// Historia H3.3 · Cola (FIFO: primero en entrar, primero en salir).
// Implementada con nodos enlazados (head y tail) para que enqueue y dequeue sean O(1).

interface QueueNode<T> {
  value: T;
  next: QueueNode<T> | null;
}

export class Queue<T> {
  private head: QueueNode<T> | null = null; // Frente de la cola (por donde salen)
  private tail: QueueNode<T> | null = null; // Final de la cola (por donde entran)
  private length = 0;                       // Contador para size en O(1)

  /** Agrega un elemento al final de la cola. O(1). */
  enqueue(value: T): void {
    const node: QueueNode<T> = { value, next: null };

    if (this.tail) {
      this.tail.next = node; // El último actual ahora apunta al nuevo
    } else {
      this.head = node;      // Si estaba vacía, el nuevo también es head
    }

    this.tail = node;
    this.length++;
  }

  /** Saca y devuelve el elemento del frente, o undefined si está vacía. O(1). */
  dequeue(): T | undefined {
    if (!this.head) return undefined;

    const value = this.head.value;
    this.head = this.head.next; // Avanza el frente al siguiente nodo

    if (!this.head) {
      this.tail = null;         // Si la cola quedó vacía, limpia tail también
    }

    this.length--;
    return value;
  }

  /** Mira el elemento del frente sin sacarlo. O(1). */
  peek(): T | undefined {
    return this.head?.value;
  }

  get size(): number {
    return this.length;
  }
}