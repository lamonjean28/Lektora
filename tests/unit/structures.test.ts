// Pruebas unitarias de las estructuras de datos (épica E3).
import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.ts';
import { Queue } from '../../src/shared/structures/queue.ts';

describe('DoublyLinkedList (H3.1)', () => {
  it('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();
    list.append('Dune');
    list.append('1984');
    list.prepend('El Principito');

    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['El Principito', 'Dune', '1984']);
  });

  it('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<string>();
    list.append('A');
    list.append('B');
    list.append('C');
    list.append('D');

    expect(list.removeAt(1)).toBe('B'); // elimina en medio
    expect(list.removeAt(0)).toBe('A'); // elimina el primero (head)
    expect(list.removeAt(1)).toBe('D'); // elimina el último (tail)
    expect(list.removeAt(5)).toBeUndefined(); // fuera de rango

    expect(list.size).toBe(1);
    expect(list.toArray()).toEqual(['C']);
  });

  it('toArray recorre de inicio a fin', () => {
    const list = new DoublyLinkedList<number>();
    expect(list.toArray()).toEqual([]);

    list.append(10);
    list.prepend(5);
    list.append(20);
    expect(list.toArray()).toEqual([5, 10, 20]);
  });
});

describe('Queue (H3.3)', () => {
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const queue = new Queue<string>();
    expect(queue.peek()).toBeUndefined();
    expect(queue.dequeue()).toBeUndefined();

    queue.enqueue('Notificación 1');
    queue.enqueue('Notificación 2');
    queue.enqueue('Notificación 3');

    expect(queue.size).toBe(3);
    expect(queue.peek()).toBe('Notificación 1');

    expect(queue.dequeue()).toBe('Notificación 1');
    expect(queue.dequeue()).toBe('Notificación 2');
    expect(queue.dequeue()).toBe('Notificación 3');
    expect(queue.dequeue()).toBeUndefined();
    expect(queue.size).toBe(0);
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    const total = 100_000;

    for (let i = 0; i < total; i++) {
      queue.enqueue(i);
    }

    const start = performance.now();
    for (let i = 0; i < total; i++) {
      queue.dequeue();
    }
    const elapsedMs = performance.now() - start;

    expect(queue.size).toBe(0);
    expect(elapsedMs).toBeLessThan(100); // Con shift() tardaría varios segundos
  });
});

describe('HashTable (H3.4)', () => {
  it.todo('set y get guardan y recuperan por clave');
  it.todo('resuelve colisiones sin perder datos');
  it.todo('crece (rehash) al superar el factor de carga');
  it.todo('busca en tiempo constante promedio con 10.000 claves');
});