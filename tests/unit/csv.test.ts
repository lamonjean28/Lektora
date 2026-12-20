import { describe, expect, it } from 'vitest';
import { exportToCsv, importFromCsv } from '../../src/shared/csv.ts';

describe('CSV import/export (H5.3)', () => {
  it('exporta registros a CSV escapando comas y comillas dobles', () => {
    const books = [
      { title: 'Dune', author: 'Frank Herbert', pages: 412 },
      { title: 'Hola, "Mundo"', author: 'Ana Pérez', pages: 120 },
    ];

    const csv = exportToCsv(books, ['title', 'author', 'pages']);
    expect(csv).toBe(
      'title,author,pages\nDune,Frank Herbert,412\n"Hola, ""Mundo""",Ana Pérez,120',
    );
  });

  it('importa CSV respetando comillas escapadas y saltos CRLF de Windows', () => {
    const csv = 'title,author,pages\r\nDune,Frank Herbert,412\r\n"Hola, ""Mundo""",Ana Pérez,120\r\n';
    const records = importFromCsv(csv);

    expect(records).toEqual([
      { title: 'Dune', author: 'Frank Herbert', pages: '412' },
      { title: 'Hola, "Mundo"', author: 'Ana Pérez', pages: '120' },
    ]);
  });

  it('devuelve un arreglo vacío si el CSV no tiene contenido', () => {
    expect(importFromCsv('')).toEqual([]);
    expect(importFromCsv('   \n\r\n')).toEqual([]);
  });
});