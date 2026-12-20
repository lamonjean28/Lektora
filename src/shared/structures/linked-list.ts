// Historia H3.1 · Lista doblemente enlazada.
// Cada nodo conoce a su anterior (prev) y a su siguiente (next).

interface Node<T> {
  value: T;
  prev: Node<T> | null;
  next: Node<T> | null;
}

export class DoublyLinkedList<T> {
  private head: Node<T> | null = null; // Primer nodo
  private tail: Node<T> | null = null; // Último nodo
  private length = 0;                  // Contador para size en O(1)

  append(value: T): void {
    const node: Node<T> = { value, prev: this.tail, next: null };

    if (this.tail) {
      this.tail.next = node; // Conecta el último actual con el nuevo
    } else {
      this.head = node;      // Si estaba vacía, el nuevo también es head
    }

    this.tail = node;
    this.length++;
  }

  prepend(value: T): void {
    const node: Node<T> = { value, prev: null, next: this.head };

    if (this.head) {
      this.head.prev = node; // Conecta el primero actual hacia atrás con el nuevo
    } else {
      this.tail = node;      // Si estaba vacía, el nuevo también es tail
    }

    this.head = node;
    this.length++;
  }

  removeAt(index: number): T | undefined {
    if (index < 0 || index >= this.length) return undefined;

    let current: Node<T> | null;

    // Optimización: si está en la primera mitad recorre desde head; si no, desde tail
    if (index < this.length / 2) {
      current = this.head;
      for (let i = 0; i < index; i++) {
        current = current!.next;
      }
    } else {
      current = this.tail;
      for (let i = this.length - 1; i > index; i--) {
        current = current!.prev;
      }
    }

    if (!current) return undefined;

    // Reconecta el nodo anterior con el siguiente
    if (current.prev) {
      current.prev.next = current.next;
    } else {
      this.head = current.next; // Se eliminó el primero
    }

    // Reconecta el nodo siguiente con el anterior
    if (current.next) {
      current.next.prev = current.prev;
    } else {
      this.tail = current.prev; // Se eliminó el último
    }

    this.length--;
    return current.value;
  }

  get size(): number {
    return this.length;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;

    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }
}