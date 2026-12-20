// Historia H3.4 · Tabla hash con manejo de colisiones por encadenamiento.
// Sin usar Map ni objetos como diccionario interno.

type Entry<V> = [key: string, value: V];

export class HashTable<V> {
  private buckets: Entry<V>[][];
  private count = 0;
  private readonly loadFactor = 0.75;

  constructor(initialCapacity = 64) {
    this.buckets = Array.from({ length: initialCapacity }, () => []);
  }

  /** Función hash polinómica: convierte un string en un índice válido del arreglo. */
  private hash(key: string, capacity = this.buckets.length): number {
    let h = 5381;
    for (let i = 0; i < key.length; i++) {
      h = (h * 33) ^ key.charCodeAt(i);
    }
    return (h >>> 0) % capacity;
  }

  /** Duplica la capacidad del arreglo y reubica todos los pares existentes. */
  private rehash(): void {
    const oldBuckets = this.buckets;
    const newCapacity = oldBuckets.length * 2;
    this.buckets = Array.from({ length: newCapacity }, () => []);

    for (const bucket of oldBuckets) {
      for (const [key, value] of bucket) {
        const index = this.hash(key, newCapacity);
        this.buckets[index]!.push([key, value]);
      }
    }
  }

  /** Guarda o actualiza un par clave-valor. O(1) promedio. */
  set(key: string, value: V): void {
    if ((this.count + 1) / this.buckets.length > this.loadFactor) {
      this.rehash();
    }

    const index = this.hash(key);
    const bucket = this.buckets[index]!;

    for (const entry of bucket) {
      if (entry[0] === key) {
        entry[1] = value; // Si la clave ya existe, actualiza su valor
        return;
      }
    }

    bucket.push([key, value]);
    this.count++;
  }

  /** Recupera el valor asociado a la clave, o undefined si no existe. O(1) promedio. */
  get(key: string): V | undefined {
    const bucket = this.buckets[this.hash(key)]!;
    for (const [entryKey, value] of bucket) {
      if (entryKey === key) return value;
    }
    return undefined;
  }

  /** Indica si la clave existe en la tabla. O(1) promedio. */
  has(key: string): boolean {
    const bucket = this.buckets[this.hash(key)]!;
    for (const [entryKey] of bucket) {
      if (entryKey === key) return true;
    }
    return false;
  }

  /** Elimina la clave si existe y devuelve true; si no, false. O(1) promedio. */
  delete(key: string): boolean {
    const bucket = this.buckets[this.hash(key)]!;
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i]![0] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }
    return false;
  }

  get size(): number {
    return this.count;
  }

  /** Expone la cantidad actual de cubetas (útil para probar rehash). */
  get capacity(): number {
    return this.buckets.length;
  }
}