// Algoritmos de ordenamiento (Unidad 2 · épica E4).
// Todos reciben una función de comparación, igual que Array.prototype.sort:
//   compare(a, b) < 0  → a va antes que b
//   compare(a, b) > 0  → b va antes que a
//   compare(a, b) = 0  → da igual
// Y todos devuelven un arreglo NUEVO: no modifican el original.

export type Compare<T> = (a: T, b: T) => number;

/**
 * EJEMPLO RESUELTO · Burbuja. O(n²). Sirve como línea base en el benchmark (H4.3).
 * Recorre el arreglo intercambiando vecinos desordenados; si en una pasada no hubo
 * intercambios, ya está ordenado y se detiene antes.
 */
export function bubbleSort<T>(items: readonly T[], compare: Compare<T>): T[] {
  const result = [...items];
  for (let end = result.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (compare(result[i] as T, result[i + 1] as T) > 0) {
        [result[i], result[i + 1]] = [result[i + 1] as T, result[i] as T];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return result;
}

function merge<T>(left: T[], right: T[], compare: Compare<T>): T[] {
  const merged: T[] = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    // <= garantiza estabilidad: si son iguales, mantiene primero el de la izquierda
    if (compare(left[i] as T, right[j] as T) <= 0) {
      merged.push(left[i++] as T);
    } else {
      merged.push(right[j++] as T);
    }
  }

  while (i < left.length) merged.push(left[i++] as T);
  while (j < right.length) merged.push(right[j++] as T);
  return merged;
}

/** Historia H4.1 · Mergesort. O(n log n) y estable. */
export function mergeSort<T>(items: readonly T[], compare: Compare<T>): T[] {
  if (items.length <= 1) return [...items];

  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid), compare);
  const right = mergeSort(items.slice(mid), compare);
  return merge(left, right, compare);
}

/** Historia H4.1 · Quicksort. O(n log n) en promedio, con pivote del medio para no degradarse en arreglos ordenados. */
export function quickSort<T>(items: readonly T[], compare: Compare<T>): T[] {
  const result = [...items];
  if (result.length <= 1) return result;

  function partition(low: number, high: number): number {
    // Pivote en el medio para evitar O(n²) en arreglos ya ordenados
    const mid = Math.floor((low + high) / 2);
    const pivot = result[mid] as T;
    let i = low - 1;
    let j = high + 1;

    while (true) {
      do {
        i++;
      } while (compare(result[i] as T, pivot) < 0);

      do {
        j--;
      } while (compare(result[j] as T, pivot) > 0);

      if (i >= j) return j;
      [result[i], result[j]] = [result[j] as T, result[i] as T];
    }
  }

  function sort(low: number, high: number): void {
    if (low >= high) return;
    const p = partition(low, high);
    sort(low, p);
    sort(p + 1, high);
  }

  sort(0, result.length - 1);
  return result;
}