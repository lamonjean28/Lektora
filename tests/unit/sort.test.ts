// Pruebas de ordenamiento y búsqueda.
import { describe, expect, it } from 'vitest';
import { binarySearch } from '../../src/shared/algorithms/search.ts';
import { bubbleSort, mergeSort, quickSort } from '../../src/shared/algorithms/sort.ts';

const byNumber = (a: number, b: number) => a - b;

describe('bubbleSort (ejemplo resuelto)', () => {
  it('ordena números de menor a mayor', () => {
    expect(bubbleSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
  });

  it('no modifica el arreglo original', () => {
    const original = [3, 1, 2];
    bubbleSort(original, byNumber);
    expect(original).toEqual([3, 1, 2]);
  });

  it('maneja arreglos vacíos, de un elemento y con repetidos', () => {
    expect(bubbleSort([], byNumber)).toEqual([]);
    expect(bubbleSort([7], byNumber)).toEqual([7]);
    expect(bubbleSort([2, 1, 2, 1], byNumber)).toEqual([1, 1, 2, 2]);
  });

  it('ordena objetos por cualquier criterio', () => {
    const people = [{ name: 'Ana', age: 30 }, { name: 'Luis', age: 21 }];
    expect(bubbleSort(people, (a, b) => a.age - b.age).map((p) => p.name)).toEqual(['Luis', 'Ana']);
  });
});

describe('mergeSort (H4.1)', () => {
  it('ordena números de menor a mayor', () => {
    expect(mergeSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
    expect(mergeSort([], byNumber)).toEqual([]);
    expect(mergeSort([42], byNumber)).toEqual([42]);
  });

  it('es estable: los elementos iguales conservan su orden original', () => {
    const items = [
      { key: 2, id: 'primero' },
      { key: 1, id: 'a' },
      { key: 2, id: 'segundo' },
      { key: 1, id: 'b' },
      { key: 2, id: 'tercero' },
    ];
    const sorted = mergeSort(items, (a, b) => a.key - b.key);
    expect(sorted.map((x) => x.id)).toEqual(['a', 'b', 'primero', 'segundo', 'tercero']);
  });

  it('da el mismo resultado que Array.prototype.sort con 10.000 números al azar', () => {
    const data = Array.from({ length: 10_000 }, () => Math.floor(Math.random() * 100_000));
    const expected = [...data].sort(byNumber);
    expect(mergeSort(data, byNumber)).toEqual(expected);
  });
});

describe('quickSort (H4.1)', () => {
  it('ordena números de menor a mayor', () => {
    expect(quickSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
    expect(quickSort([], byNumber)).toEqual([]);
    expect(quickSort([7], byNumber)).toEqual([7]);
  });

  it('no se degrada con un arreglo ya ordenado de 10.000 elementos', () => {
    const sorted = Array.from({ length: 10_000 }, (_, i) => i);
    const start = performance.now();
    const result = quickSort(sorted, byNumber);
    const elapsedMs = performance.now() - start;

    expect(result).toEqual(sorted);
    expect(elapsedMs).toBeLessThan(200);
  });
});

describe('binarySearch (H4.2)', () => {
  it('encuentra el índice de un elemento existente', () => {
    const sorted = [1, 3, 5, 7, 9, 11, 13];
    expect(binarySearch(sorted, 1, byNumber)).toBe(0);
    expect(binarySearch(sorted, 7, byNumber)).toBe(3);
    expect(binarySearch(sorted, 13, byNumber)).toBe(6);
  });

  it('devuelve -1 si el elemento no está', () => {
    const sorted = [1, 3, 5, 7, 9, 11, 13];
    expect(binarySearch(sorted, 0, byNumber)).toBe(-1);
    expect(binarySearch(sorted, 6, byNumber)).toBe(-1);
    expect(binarySearch(sorted, 20, byNumber)).toBe(-1);
    expect(binarySearch([], 5, byNumber)).toBe(-1);
  });
});